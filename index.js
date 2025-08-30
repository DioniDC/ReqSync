const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  downloadMediaMessage,
} = require('@whiskeysockets/baileys');

const express = require('express');
const multer = require('multer');
const fs = require('fs-extra');
const path = require('path');
const OpenAI = require('openai');
const qrcode = require('qrcode-terminal');
const database = require('./database');
const AdvancedPDFGenerator = require('./pdfGenerator');
const IntelligentAnalyzer = require('./analysis');
const logger = require('./logger');

require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Configuração OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const analyzer = new IntelligentAnalyzer(process.env.OPENAI_API_KEY);
const pdfGenerator = new AdvancedPDFGenerator();

// Função de transcrição
async function transcribeAudio(audioPath) {
  console.log('🎤 Transcrevendo áudio:', audioPath);
  const transcription = await openai.audio.transcriptions.create({
    file: fs.createReadStream(audioPath),
    model: 'whisper-1',
    language: 'pt',
  });
  return transcription.text;
}

// Análise de requisitos
async function processRequirements(transcription) {
  try {
    console.log('🤖 Analisando requisitos...');
    return await analyzer.analyzeContent(transcription);
  } catch (err) {
    console.error('Erro na análise inteligente, fallback → simples');
    const completion = await openai.chat.completions.create({
      model: 'gpt-4.1-mini',
      messages: [
        {
          role: 'user',
          content: `Analise os requisitos deste texto:\n\n${transcription}`,
        },
      ],
      temperature: 0.3,
    });
    return completion.choices[0].message.content;
  }
}

// Gerar PDF
function generatePDF(requirements, filename, metadata = {}) {
  const pdfPath = pdfGenerator.generatePDF(requirements, filename, metadata);
  return pdfPath;
}

// Conexão WhatsApp com Baileys
async function connectToWhatsApp() {
  const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');

  const sock = makeWASocket({
    auth: state,
    printQRInTerminal: false,
  });

  // Atualizações de conexão
  sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect, qr } = update;

    if (qr) {
      console.log('QR Code recebido. Escaneie no WhatsApp:');
      qrcode.generate(qr, { small: true });
    }

    if (connection === 'close') {
      const reason =
        lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
      console.log('⚠️ Conexão fechada, tentando reconectar...');
      if (reason) connectToWhatsApp();
    } else if (connection === 'open') {
      console.log('✅ WhatsApp conectado e pronto!');
    }
  });

  sock.ev.on('creds.update', saveCreds);

  // Processar mensagens recebidas
  sock.ev.on('messages.upsert', async ({ messages }) => {
    const m = messages[0];
    if (!m.message) return;

    const jid = m.key.remoteJid;
    const messageType = Object.keys(m.message)[0];
    console.log('📩 Mensagem recebida:', { from: jid, type: messageType });

    // ---- Áudio ----
    if (['audioMessage'].includes(messageType)) {
      try {
        await sock.sendMessage(jid, {
          text: '🎵 Áudio recebido! Processando...',
        });

        // Baixar o áudio
        const buffer = await downloadMediaMessage(m, 'buffer', {}, { logger });
        const audioPath = path.join(
          __dirname,
          'temp',
          `audio_${Date.now()}.ogg`
        );
        fs.ensureDirSync(path.dirname(audioPath));
        fs.writeFileSync(audioPath, buffer);

        // Transcrever
        const transcription = await transcribeAudio(audioPath);
        console.log('📝 Transcrição (trecho):', transcription.slice(0, 100));

        // Analisar requisitos
        const requirements = await processRequirements(transcription);

        // Gerar PDF
        const pdfFilename = `OS_${Date.now()}.pdf`;
        const pdfPath = generatePDF(requirements, pdfFilename, {
          participants: 'Equipe de Sizing',
        });

        // Salvar no banco
        const analysisId = database.saveAnalysis(
          jid,
          transcription,
          requirements,
          {}
        );

        // Enviar PDF
        await sock.sendMessage(jid, {
          document: { url: pdfPath },
          mimetype: 'application/pdf',
          fileName: pdfFilename,
          caption: `📄 Requisitos processados!\nID: ${analysisId}`,
        });

        fs.removeSync(audioPath);
      } catch (err) {
        console.error('❌ Erro ao processar áudio:', err);
        await sock.sendMessage(jid, {
          text: '❌ Erro ao processar seu áudio. Tente novamente.',
        });
      }
    }

    // ---- Comandos de texto ----
    if (m.message.conversation) {
      const text = m.message.conversation.trim().toLowerCase();

      if (text === '!status') {
        const stats = database.getStats();
        await sock.sendMessage(jid, {
          text: `✅ Bot ativo!\n\nTotal análises: ${stats.totalAnalyses}\nUsuários únicos: ${stats.uniqueUsers}`,
        });
      }

      if (text === '!help') {
        await sock.sendMessage(jid, {
          text: `🤖 *Bot de Processamento de OS*\n\n• Envie um áudio com discussão\n• !status - Status\n• !help - Ajuda`,
        });
      }

      if (text === '!historico') {
        const history = database.getAnalysesByPhone(jid);
        if (history.length === 0) {
          await sock.sendMessage(jid, { text: 'Nenhum histórico encontrado.' });
        } else {
          let response = '📋 Seu histórico:\n\n';
          history.slice(-5).forEach((a, i) => {
            response += `${i + 1}. ${new Date(a.timestamp).toLocaleString(
              'pt-BR'
            )} - ID: ${a.id}\n`;
          });
          await sock.sendMessage(jid, { text: response });
        }
      }
    }
  });
}

// Inicializar WhatsApp
connectToWhatsApp().catch(console.error);

// Rota de teste HTTP
app.get('/', (req, res) => {
  res.send(`
    <h1>Bot WhatsApp OS Processor</h1>
    <p>Status: Ativo</p>
    <p>Envie um áudio no WhatsApp para testar</p>
  `);
});

// Start servidor HTTP
app.listen(port, '0.0.0.0', () => {
  console.log(`Servidor rodando na porta ${port}`);
});
