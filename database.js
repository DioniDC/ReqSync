const fs = require('fs-extra');
const path = require('path');

class SimpleDatabase {
    constructor() {
        this.dbDir = path.join(__dirname, 'database');
        this.analysesFile = path.join(this.dbDir, 'analyses.json');
        fs.ensureDirSync(this.dbDir);
        
        // Inicializar arquivo se não existir
        if (!fs.existsSync(this.analysesFile)) {
            fs.writeJsonSync(this.analysesFile, []);
        }
    }

    // Salvar análise
    saveAnalysis(phoneNumber, transcription, analysis, metadata = {}) {
        try {
            const analyses = this.getAnalyses();
            
            const newAnalysis = {
                id: Date.now().toString(),
                phoneNumber: phoneNumber.replace(/\d{4}$/, 'XXXX'), // Mascarar número
                timestamp: new Date().toISOString(),
                transcriptionLength: transcription.length,
                analysis,
                metadata,
                createdAt: new Date().toISOString()
            };
            
            analyses.push(newAnalysis);
            
            // Manter apenas os últimos 100 registros
            if (analyses.length > 100) {
                analyses.splice(0, analyses.length - 100);
            }
            
            fs.writeJsonSync(this.analysesFile, analyses, { spaces: 2 });
            
            return newAnalysis.id;
        } catch (error) {
            console.error('Erro ao salvar análise:', error);
            throw error;
        }
    }

    // Obter todas as análises
    getAnalyses() {
        try {
            return fs.readJsonSync(this.analysesFile);
        } catch (error) {
            console.error('Erro ao ler análises:', error);
            return [];
        }
    }

    // Obter análise por ID
    getAnalysisById(id) {
        try {
            const analyses = this.getAnalyses();
            return analyses.find(analysis => analysis.id === id);
        } catch (error) {
            console.error('Erro ao buscar análise:', error);
            return null;
        }
    }

    // Obter análises por número de telefone
    getAnalysesByPhone(phoneNumber) {
        try {
            const maskedPhone = phoneNumber.replace(/\d{4}$/, 'XXXX');
            const analyses = this.getAnalyses();
            return analyses.filter(analysis => analysis.phoneNumber === maskedPhone);
        } catch (error) {
            console.error('Erro ao buscar análises por telefone:', error);
            return [];
        }
    }

    // Obter estatísticas
    getStats() {
        try {
            const analyses = this.getAnalyses();
            
            return {
                totalAnalyses: analyses.length,
                uniqueUsers: [...new Set(analyses.map(a => a.phoneNumber))].length,
                averageTranscriptionLength: analyses.reduce((sum, a) => sum + a.transcriptionLength, 0) / analyses.length || 0,
                lastAnalysis: analyses.length > 0 ? analyses[analyses.length - 1].timestamp : null
            };
        } catch (error) {
            console.error('Erro ao calcular estatísticas:', error);
            return null;
        }
    }

    // Limpar análises antigas (mais de 30 dias)
    cleanOldAnalyses() {
        try {
            const analyses = this.getAnalyses();
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
            
            const recentAnalyses = analyses.filter(analysis => 
                new Date(analysis.timestamp) > thirtyDaysAgo
            );
            
            fs.writeJsonSync(this.analysesFile, recentAnalyses, { spaces: 2 });
            
            return analyses.length - recentAnalyses.length; // Retorna quantas foram removidas
        } catch (error) {
            console.error('Erro ao limpar análises antigas:', error);
            return 0;
        }
    }
}

module.exports = new SimpleDatabase();

