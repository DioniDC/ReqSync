const { jsPDF } = require('jspdf');
const fs = require('fs-extra');
const path = require('path');

class AdvancedPDFGenerator {
    constructor() {
        this.pageWidth = 210; // A4 width in mm
        this.pageHeight = 297; // A4 height in mm
        this.margin = 20;
        this.maxWidth = this.pageWidth - 2 * this.margin;
        this.currentY = this.margin;
    }

    generatePDF(requirements, filename, metadata = {}) {
        try {
            console.log('Gerando PDF avançado...');
            
            const doc = new jsPDF();
            this.currentY = this.margin;
            
            // Cabeçalho
            this.addHeader(doc, metadata);
            
            // Conteúdo principal
            this.addContent(doc, requirements);
            
            // Rodapé
            this.addFooter(doc);
            
            // Salvar arquivo
            const pdfPath = path.join(__dirname, 'pdfs', filename);
            fs.ensureDirSync(path.dirname(pdfPath));
            doc.save(pdfPath);
            
            console.log('PDF avançado gerado:', pdfPath);
            return pdfPath;
            
        } catch (error) {
            console.error('Erro na geração do PDF avançado:', error);
            throw error;
        }
    }

    addHeader(doc, metadata) {
        // Logo/Título principal
        doc.setFontSize(20);
        doc.setFont(undefined, 'bold');
        doc.text('ORDEM DE SERVIÇO', this.margin, this.currentY);
        
        this.currentY += 10;
        
        // Subtítulo
        doc.setFontSize(14);
        doc.setFont(undefined, 'normal');
        doc.text('Análise de Requisitos - Reunião de Sizing', this.margin, this.currentY);
        
        this.currentY += 15;
        
        // Informações do documento
        doc.setFontSize(10);
        doc.text(`Data de Geração: ${new Date().toLocaleDateString('pt-BR')}`, this.margin, this.currentY);
        this.currentY += 5;
        doc.text(`Hora: ${new Date().toLocaleTimeString('pt-BR')}`, this.margin, this.currentY);
        
        if (metadata.duration) {
            this.currentY += 5;
            doc.text(`Duração da Reunião: ${metadata.duration}`, this.margin, this.currentY);
        }
        
        if (metadata.participants) {
            this.currentY += 5;
            doc.text(`Participantes: ${metadata.participants}`, this.margin, this.currentY);
        }
        
        this.currentY += 15;
        
        // Linha separadora
        doc.setLineWidth(0.5);
        doc.line(this.margin, this.currentY, this.pageWidth - this.margin, this.currentY);
        this.currentY += 10;
    }

    addContent(doc, requirements) {
        // Dividir o conteúdo em seções
        const sections = this.parseContent(requirements);
        
        sections.forEach(section => {
            this.addSection(doc, section.title, section.content);
        });
    }

    parseContent(requirements) {
        const sections = [];
        const lines = requirements.split('\n');
        let currentSection = null;
        
        lines.forEach(line => {
            line = line.trim();
            
            // Detectar títulos (linhas que começam com # ou ##)
            if (line.startsWith('# ') || line.startsWith('## ')) {
                if (currentSection) {
                    sections.push(currentSection);
                }
                currentSection = {
                    title: line.replace(/^#+\s*/, ''),
                    content: []
                };
            } else if (line.length > 0 && currentSection) {
                currentSection.content.push(line);
            }
        });
        
        if (currentSection) {
            sections.push(currentSection);
        }
        
        return sections;
    }

    addSection(doc, title, content) {
        // Verificar se precisa de nova página
        if (this.currentY > this.pageHeight - 40) {
            doc.addPage();
            this.currentY = this.margin;
        }
        
        // Título da seção
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text(title, this.margin, this.currentY);
        this.currentY += 8;
        
        // Conteúdo da seção
        doc.setFontSize(10);
        doc.setFont(undefined, 'normal');
        
        content.forEach(paragraph => {
            if (paragraph.trim().length > 0) {
                const lines = doc.splitTextToSize(paragraph, this.maxWidth);
                
                // Verificar se precisa de nova página
                if (this.currentY + (lines.length * 5) > this.pageHeight - 20) {
                    doc.addPage();
                    this.currentY = this.margin;
                }
                
                doc.text(lines, this.margin, this.currentY);
                this.currentY += lines.length * 5 + 3;
            }
        });
        
        this.currentY += 5; // Espaço entre seções
    }

    addFooter(doc) {
        const pageCount = doc.internal.getNumberOfPages();
        
        for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            
            // Linha no rodapé
            doc.setLineWidth(0.3);
            doc.line(this.margin, this.pageHeight - 15, this.pageWidth - this.margin, this.pageHeight - 15);
            
            // Texto do rodapé
            doc.setFontSize(8);
            doc.setFont(undefined, 'normal');
            doc.text('Documento gerado automaticamente pelo Sistema de Análise de OS', 
                    this.margin, this.pageHeight - 10);
            
            // Número da página
            doc.text(`Página ${i} de ${pageCount}`, 
                    this.pageWidth - this.margin - 20, this.pageHeight - 10);
        }
    }

    // Método para gerar PDF com análise de confiança
    generateDetailedPDF(requirements, confidenceAnalysis, filename, metadata = {}) {
        try {
            console.log('Gerando PDF detalhado com análise de confiança...');
            
            const doc = new jsPDF();
            this.currentY = this.margin;
            
            // Cabeçalho
            this.addHeader(doc, metadata);
            
            // Resumo executivo (primeira página)
            this.addExecutiveSummary(doc, requirements);
            
            // Nova página para conteúdo detalhado
            doc.addPage();
            this.currentY = this.margin;
            
            // Conteúdo principal
            this.addContent(doc, requirements);
            
            // Nova página para análise de confiança
            doc.addPage();
            this.currentY = this.margin;
            
            // Análise de confiança
            this.addContent(doc, confidenceAnalysis);
            
            // Rodapé
            this.addFooter(doc);
            
            // Salvar arquivo
            const pdfPath = path.join(__dirname, 'pdfs', filename);
            fs.ensureDirSync(path.dirname(pdfPath));
            doc.save(pdfPath);
            
            console.log('PDF detalhado gerado:', pdfPath);
            return pdfPath;
            
        } catch (error) {
            console.error('Erro na geração do PDF detalhado:', error);
            throw error;
        }
    }

    addExecutiveSummary(doc, requirements) {
        doc.setFontSize(16);
        doc.setFont(undefined, 'bold');
        doc.text('RESUMO EXECUTIVO', this.margin, this.currentY);
        this.currentY += 15;
        
        // Extrair resumo do conteúdo
        const lines = requirements.split('\n');
        let summaryContent = '';
        let inSummary = false;
        
        lines.forEach(line => {
            if (line.includes('RESUMO EXECUTIVO')) {
                inSummary = true;
                return;
            }
            if (inSummary && line.startsWith('##') && !line.includes('RESUMO')) {
                inSummary = false;
                return;
            }
            if (inSummary && line.trim().length > 0) {
                summaryContent += line + '\n';
            }
        });
        
        if (summaryContent.trim().length > 0) {
            doc.setFontSize(11);
            doc.setFont(undefined, 'normal');
            const summaryLines = doc.splitTextToSize(summaryContent, this.maxWidth);
            doc.text(summaryLines, this.margin, this.currentY);
        }
    }
}

module.exports = AdvancedPDFGenerator;

