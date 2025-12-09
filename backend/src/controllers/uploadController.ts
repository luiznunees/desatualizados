import { Request, Response } from 'express';
import fs from 'fs';
const pdf = require('pdf-parse');
import { automationService } from '../services/automationService';
import { normalizePhone } from '../utils/phoneNormalizer';

// Helper interface for parsed items
interface ParsedProperty {
    vista_id: string;
    endereco: string;
    proprietario: string;
    telefone: string;
    dias_desatualizado: number;
}

export const uploadPdf = async (req: Request, res: Response) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }

    try {
        const dataBuffer = fs.readFileSync(req.file.path);
        const data = await pdf(dataBuffer);

        // Parsing Logic
        const text = data.text;
        const lines: string[] = text.split('\n').filter((line: string) => line.trim().length > 0);

        const properties: ParsedProperty[] = [];

        // Regex for Brazilian phones: (XX) 9XXXX-XXXX or similar
        const phoneRegex = /\(?\d{2}\)?\s?9?\d{4}[-\s]?\d{4}/g;

        let currentProperty: Partial<ParsedProperty> = {};

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();

            // Heuristic 1: Detect Phone
            const phoneMatch = line.match(phoneRegex);
            if (phoneMatch) {
                const phone = phoneMatch[0];
                const parts = line.split(phone);
                const possibleName = parts[0].replace(/[-:]/g, '').trim();

                if (possibleName.length > 3) {
                    currentProperty.proprietario = possibleName;
                } else {
                    // Maybe name is on previous line?
                    if (i > 0) currentProperty.proprietario = lines[i - 1].trim();
                    else currentProperty.proprietario = "Proprietário Desconhecido";
                }

                currentProperty.telefone = phone;

                // Heuristic 2: Search for ID backwards
                let foundId = false;
                for (let j = 1; j <= 5; j++) {
                    if (i - j < 0) break;
                    const prevLine = lines[i - j];
                    // Look for digits at start or "Ref"
                    const idMatch = prevLine.match(/(?:Ref|Cód|Código)[:\s]*(\d+)/i) || prevLine.match(/^(\d{4,})/);
                    if (idMatch) {
                        currentProperty.vista_id = idMatch[1];
                        foundId = true;
                        // Address might be between ID and Name
                        if (j > 1) {
                            currentProperty.endereco = lines[i - j + 1].trim();
                        }
                        break;
                    }
                }

                if (!currentProperty.vista_id) {
                    currentProperty.vista_id = `MOCK-${Math.floor(Math.random() * 10000)}`;
                }
                if (!currentProperty.endereco) {
                    currentProperty.endereco = "Endereço não identificado no PDF";
                }

                currentProperty.dias_desatualizado = 30; // Default

                if (currentProperty.telefone) {
                    properties.push(currentProperty as ParsedProperty);
                    currentProperty = {}; // Reset
                }
            }
        }

        console.log(`📄 Parsed ${properties.length} properties from PDF`);

        // Remove temp file
        if (fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }

        if (properties.length === 0) {
            return res.status(400).json({
                error: 'No properties found in PDF',
                debug_text_sample: text.slice(0, 500)
            });
        }

        // Trigger Automation
        const corretorId = (req as any).userId;

        const result = await automationService.runFromUpload(corretorId, properties);

        return res.json(result);

    } catch (error: any) {
        console.error('Upload Error:', error);
        if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
        return res.status(500).json({ error: error.message });
    }
};
