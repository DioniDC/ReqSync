const IntelligentAnalyzer = require('./analysis');
const AdvancedPDFGenerator = require('./pdfGenerator');
const logger = require('./logger');
const database = require('./database');
require('dotenv').config();

// Exemplo de transcrição simulada de uma reunião de sizing
const sampleTranscription = `
Então pessoal, vamos começar o sizing dessa nova funcionalidade do sistema de vendas. 
O cliente quer um dashboard para acompanhar as vendas em tempo real.

João: Certo, então basicamente ele quer ver as vendas acontecendo ao vivo né?

Maria: Isso, mas não é só isso. Ele mencionou que quer filtros por vendedor, por região, por produto...

João: Ah sim, e também gráficos. Ele falou de gráficos de pizza e de barras.

Pedro: Espera, mas isso vai precisar de integração com o sistema atual de vendas né? Como vamos puxar esses dados?

Maria: Boa pergunta. Acho que vamos precisar criar uma API nova ou usar a que já existe... 
Na verdade, deixa eu pensar melhor. A API atual é muito lenta para tempo real.

João: É verdade, a API atual demora uns 5 segundos para responder. Para tempo real não serve.

Pedro: Então vamos precisar de uma nova arquitetura. Talvez WebSockets para push dos dados?

Maria: Exato! WebSockets seria ideal. E podemos usar Redis para cache dos dados mais acessados.

João: E sobre a autenticação? Só vendedores podem ver seus próprios dados ou gerentes veem tudo?

Pedro: O cliente disse que gerentes veem tudo, vendedores só seus dados. E diretores veem todas as regiões.

Maria: Certo, então temos três níveis de permissão. Isso complica um pouco a query dos dados.

João: E sobre performance? Quantos usuários simultâneos ele espera?

Pedro: Ele falou que são uns 200 vendedores, mais uns 50 gerentes. Então digamos 300 usuários simultâneos no pico.

Maria: 300 usuários com WebSockets... vamos precisar de um servidor dedicado para isso.

João: E mobile? Ele quer que funcione no celular também?

Pedro: Sim, ele foi bem claro sobre isso. Tem que ser responsivo.

Maria: Então resumindo: dashboard responsivo, tempo real com WebSockets, três níveis de permissão, 
filtros múltiplos, gráficos interativos, e integração com sistema atual.

João: E prazo? Quando ele quer isso pronto?

Pedro: Ele disse que é para o final do trimestre. Então temos uns 2 meses.

Maria: 2 meses é apertado para tudo isso. Vamos ter que priorizar as funcionalidades.

João: Concordo. Eu diria que o básico seria: dashboard com vendas em tempo real, filtros básicos e gráficos simples.

Pedro: E deixar as permissões avançadas e filtros complexos para uma segunda fase?

Maria: Faz sentido. Vamos focar no MVP primeiro.
`;

async function runTest() {
    try {
        console.log('🧪 Iniciando teste do sistema...\n');
        
        // Teste 1: Análise Inteligente
        console.log('📊 Testando análise inteligente...');
        const analyzer = new IntelligentAnalyzer(process.env.OPENAI_API_KEY);
        
        if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'sua_chave_openai_aqui') {
            console.log('⚠️  OPENAI_API_KEY não configurada. Simulando análise...');
            
            const mockAnalysis = `
# ORDEM DE SERVIÇO - ANÁLISE DE REQUISITOS

## RESUMO EXECUTIVO
Dashboard de vendas em tempo real com funcionalidades de filtros, gráficos e diferentes níveis de permissão. Projeto com prazo de 2 meses, requer nova arquitetura com WebSockets.

## REQUISITOS FUNCIONAIS
- Dashboard de vendas em tempo real
- Filtros por vendedor, região e produto
- Gráficos de pizza e barras interativos
- Interface responsiva para mobile
- Sistema de autenticação com 3 níveis de permissão

## REQUISITOS NÃO FUNCIONAIS
- Suporte a 300 usuários simultâneos
- Tempo de resposta inferior a 1 segundo
- Disponibilidade 24/7
- Interface responsiva

## DECISÕES TÉCNICAS
- Implementação com WebSockets para tempo real
- Redis para cache de dados
- Servidor dedicado para WebSockets
- Arquitetura separada da API atual

## MATRIZ DE PRIORIZAÇÃO
### CRÍTICOS
- Dashboard básico com vendas em tempo real
- Autenticação e permissões básicas

### ALTOS  
- Filtros básicos (vendedor, região)
- Gráficos simples

### MÉDIOS
- Interface responsiva
- Filtros avançados

### BAIXOS
- Gráficos complexos e interativos
- Permissões avançadas
            `;
            
            console.log('✅ Análise simulada concluída');
            
            // Teste 2: Geração de PDF
            console.log('\n📄 Testando geração de PDF...');
            const pdfGenerator = new AdvancedPDFGenerator();
            const pdfPath = pdfGenerator.generatePDF(
                mockAnalysis, 
                'teste_os_exemplo.pdf',
                {
                    duration: '45 minutos',
                    participants: 'João, Maria, Pedro',
                    audioSize: '2.5 MB'
                }
            );
            
            console.log(`✅ PDF gerado com sucesso: ${pdfPath}`);
            
            // Teste 3: Sistema de Logs
            console.log('\n📝 Testando sistema de logs...');
            logger.info('Teste do sistema de logs');
            logger.warn('Teste de warning');
            logger.error('Teste de erro (simulado)');
            console.log('✅ Logs funcionando corretamente');
            
            // Teste 4: Banco de Dados
            console.log('\n💾 Testando persistência de dados...');
            const analysisId = database.saveAnalysis(
                '+5511999999999',
                sampleTranscription,
                mockAnalysis,
                { test: true, duration: '45min' }
            );
            
            const stats = database.getStats();
            console.log(`✅ Análise salva com ID: ${analysisId}`);
            console.log(`📊 Estatísticas: ${stats.totalAnalyses} análises, ${stats.uniqueUsers} usuários`);
            
            console.log('\n🎉 Todos os testes concluídos com sucesso!');
            console.log('\n📋 Próximos passos:');
            console.log('1. Configure sua OPENAI_API_KEY no arquivo .env');
            console.log('2. Execute: npm start');
            console.log('3. Escaneie o QR Code com seu WhatsApp');
            console.log('4. Envie um áudio para testar o sistema completo');
            
        } else {
            // Teste real com OpenAI (se a chave estiver configurada)
            console.log('🔑 Chave OpenAI detectada. Executando teste real...');
            const analysis = await analyzer.analyzeContent(sampleTranscription);
            console.log('✅ Análise real concluída');
            
            // Continuar com os outros testes...
            const pdfGenerator = new AdvancedPDFGenerator();
            const pdfPath = pdfGenerator.generatePDF(
                analysis, 
                'teste_os_real.pdf',
                {
                    duration: '45 minutos',
                    participants: 'João, Maria, Pedro',
                    audioSize: '2.5 MB'
                }
            );
            
            console.log(`✅ PDF real gerado: ${pdfPath}`);
            console.log('\n🎉 Teste completo realizado com sucesso!');
        }
        
    } catch (error) {
        console.error('❌ Erro durante o teste:', error.message);
        logger.logError(error, { context: 'test-example' });
    }
}

// Executar teste se chamado diretamente
if (require.main === module) {
    runTest();
}

module.exports = { runTest, sampleTranscription };

