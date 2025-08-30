# 🔄 ReqSync – Do áudio ao requisito em minutos

![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![WhatsApp](https://img.shields.io/badge/WhatsApp-Baileys-blue)
![OpenAI](https://img.shields.io/badge/OpenAI-Whisper%20%7C%20GPT--4.1--mini-orange)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

> Transforme áudios de reuniões no WhatsApp em **requisitos claros e objetivos**, automaticamente.

---

## 🚀 Visão Geral

**ReqSync** é um sistema que conecta **WhatsApp + Inteligência Artificial** para transformar reuniões de *sizing* ou discussões técnicas em **Ordens de Serviço bem estruturadas**.

Basta enviar um áudio pelo WhatsApp → o sistema **transcreve, organiza os requisitos e gera um PDF pronto para documentação**.

---

## ✨ Funcionalidades

- 🎤 **Transcrição automática** com Whisper (áudios/voz do WhatsApp até 25MB)
- 🧠 **Análise simplificada e objetiva** → só o que foi **realmente decidido**
- 🕒 **Transcrição anotada** → mostra **horário da fala** + **requisito derivado**
- 📄 **Geração de PDF profissional** com cabeçalho, rodapé e seções organizadas
- 📊 **Resumo de requisitos confirmados** e **pontos em aberto**
- 🔄 **Integração direta com WhatsApp** (via Baileys)
- 🖥️ **Servidor Web Express** para monitoramento

---

## 📂 Estrutura

```
├── index.js                        # Entrada principal (bot + servidor web)
├── analysis.js                      # Analisador detalhado (versão "consultoria")
├── IntelligentAnalyzerSimplified.js # Analisador simplificado (fala → requisito)
├── pdfGenerator.js                  # Gerador de PDFs profissionais
├── database.js                      # Persistência local em JSON
├── logger.js                        # Sistema de logs
├── .env                             # Configurações (API keys, porta, etc.)
├── /pdfs                            # PDFs gerados automaticamente
├── /temp                            # Áudios temporários baixados
└── /auth_info_baileys               # Sessão salva do WhatsApp
```

---

## ⚙️ Instalação

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/reqsync.git
   cd reqsync
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure o `.env`:
   ```ini
   OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxx
   PORT=3000
   ```

4. Rode o bot:
   ```bash
   npm start
   ```

5. Escaneie o QR Code no seu WhatsApp (*Aparelhos conectados → Conectar um aparelho*).

---

## 📲 Como Usar

- Envie um **áudio de reunião** para o número conectado.  
- O bot vai responder com:
  - ✅ Confirmação de recebimento
  - 📝 Transcrição anotada (fala + requisito derivado)
  - 📄 PDF com requisitos finais organizados

### 📌 Comandos disponíveis
- `!status` → Ver status e estatísticas do bot  
- `!historico` → Listar suas últimas análises  
- `!help` → Mostrar ajuda  

---

## 📊 Exemplo

**Entrada (áudio):**
```
"Esse projeto precisa de uma tela de cadastro de produtos com múltiplos códigos de barra..."
```

**Saída (PDF gerado):**
```
# ORDEM DE SERVIÇO - REQUISITOS FINAIS

## TRANSCRIÇÃO ANOTADA
[00:00:05] Fala: Criar tela de cadastro de produto novo.
→ Requisito derivado: Criar tela para cadastro de novos produtos.

[00:00:10] Fala: Permitir cadastro de vários códigos de barra.
→ Requisito derivado: Permitir cadastro de múltiplos códigos de barra por produto.

[00:00:15] Fala: Cada código terá estoque individual.
→ Requisito derivado: Controlar estoque individual por código de barras.

## RESUMO DE REQUISITOS CONFIRMADOS
- Cadastro de produtos com múltiplos códigos de barras
- Estoque individual por código de barras
```

---

## 🛠️ Tecnologias

- **Node.js + Express**
- **Baileys** (integração WhatsApp)
- **OpenAI Whisper** (transcrição de áudio)
- **OpenAI GPT-4.1-mini** (análise de requisitos)
- **jsPDF** (geração de PDF)
- **fs-extra** (manipulação de arquivos)
- **dotenv** (configuração de ambiente)

---

## 🔒 Requisitos

- Node.js **18+**
- Chave válida da OpenAI
- Conta WhatsApp ativa

---

## 📈 Roadmap

- [ ] Painel web com histórico e estatísticas  
- [ ] Suporte a múltiplos idiomas  
- [ ] Integração com Jira/Trello  
- [ ] Exportação também em Word  
- [ ] API REST pública  

---

## 👨‍💻 Autoria

**ReqSync** foi desenvolvido com ❤️ por Manus AI + colaboração.  
Feito para times que querem transformar **falas em requisitos claros** sem esforço.

---

## 📜 Licença

Este projeto está licenciado sob a licença MIT – veja o arquivo [LICENSE](LICENSE) para mais detalhes.
