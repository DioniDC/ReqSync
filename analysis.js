const OpenAI = require("openai");

class IntelligentAnalyzer {
    constructor(apiKey) {
        this.openai = new OpenAI({ apiKey });
    }

    /**
     * Gera análise simplificada de requisitos:
     * - Transcrição anotada (fala + requisito derivado)
     * - Resumo dos requisitos finais
     * - Pontos em aberto
     */
    async analyzeContent(transcription) {
        try {
            console.log("📊 Iniciando análise simplificada...");

            const prompt = `
Você é um analista de requisitos. Recebeu a transcrição de uma reunião de sizing.

Monte a saída no formato abaixo. 
IMPORTANTE: Seja direto e objetivo, sem floreios.

# ORDEM DE SERVIÇO - REQUISITOS FINAIS

## METADADOS
- Data de geração: ${new Date().toLocaleDateString("pt-BR")}
- Hora: ${new Date().toLocaleTimeString("pt-BR")}
- Participantes: Equipe de Sizing

## TRANSCRIÇÃO ANOTADA
Para cada fala importante:
[HH:MM:SS] Fala: [texto traduzido e resumido da fala]
→ Requisito derivado: [formulação curta e clara do requisito]

## RESUMO DE REQUISITOS CONFIRMADOS
- [lista direta dos requisitos finais decididos]

## PONTOS EM ABERTO
- [lista de pontos que não ficaram claros ou pendentes, se existirem]

Transcrição original:
${transcription}
`;

            const completion = await this.openai.chat.completions.create({
                model: "gpt-4.1-mini",
                messages: [{ role: "user", content: prompt }],
                temperature: 0.2,
            });

            const result = completion.choices[0].message.content;
            console.log("✅ Análise simplificada concluída");
            return result;
        } catch (err) {
            console.error("❌ Erro na análise simplificada:", err);
            throw err;
        }
    }
}

module.exports = IntelligentAnalyzer;
