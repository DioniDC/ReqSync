const fs = require('fs-extra');
const path = require('path');

class Logger {
    constructor() {
        this.logDir = path.join(__dirname, 'logs');
        fs.ensureDirSync(this.logDir);
    }

    log(level, message, data = null) {
        const timestamp = new Date().toISOString();
        const logEntry = {
            timestamp,
            level,
            message,
            data
        };

        // Log no console
        console.log(`[${timestamp}] ${level.toUpperCase()}: ${message}`);
        if (data) {
            console.log('Data:', data);
        }

        // Log em arquivo
        const logFile = path.join(this.logDir, `${new Date().toISOString().split('T')[0]}.log`);
        const logLine = JSON.stringify(logEntry) + '\n';
        
        fs.appendFileSync(logFile, logLine);
    }

    info(message, data = null) {
        this.log('info', message, data);
    }

    error(message, data = null) {
        this.log('error', message, data);
    }

    warn(message, data = null) {
        this.log('warn', message, data);
    }

    debug(message, data = null) {
        this.log('debug', message, data);
    }

    // Log específico para processamento de áudio
    logAudioProcessing(phoneNumber, audioSize, transcriptionLength, processingTime) {
        this.info('Audio processed', {
            phoneNumber: phoneNumber.replace(/\d{4}$/, 'XXXX'), // Mascarar últimos 4 dígitos
            audioSize,
            transcriptionLength,
            processingTime
        });
    }

    // Log de erros com contexto
    logError(error, context = {}) {
        this.error(error.message, {
            stack: error.stack,
            context
        });
    }
}

module.exports = new Logger();

