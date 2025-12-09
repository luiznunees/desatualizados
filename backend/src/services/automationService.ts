import { v4 as uuidv4 } from 'uuid';
import prisma from '../config/database';
import { vistaService } from './vistaService';
import { wahaService } from './wahaService';
import { normalizePhone, sleep } from '../utils/phoneNormalizer';

interface PropertyItem {
    vista_id: string;
    endereco: string;
    proprietario: string;
    telefone: string;
    dias_desatualizado: number;
}

export class AutomationService {
    async run(corretorId: string, isManual = false) {
        console.log(`🤖 Starting Automation (Manual: ${isManual})`);

        // 1. Create Automation Record
        const automation = await prisma.automation.create({
            data: {
                corretor_id: corretorId,
                tipo: isManual ? 'manual' : 'agendada',
                status: 'running',
                inicio: new Date()
            }
        });

        try {
            // 2. Login Vista Soft
            await vistaService.login();

            // 3. Extract Properties
            const properties = await vistaService.extractOutdatedProperties();
            console.log(`📊 Extracted ${properties.length} properties`);

            await vistaService.close();

            // 4. Process Properties
            return await this.processProperties(properties, automation.id, corretorId);

        } catch (error: any) {
            console.error('❌ Automation Error:', error);
            await vistaService.close();
            await prisma.automation.update({
                where: { id: automation.id },
                data: {
                    status: 'failed',
                    fim: new Date(),
                    erro: error.message
                }
            });
            throw error;
        }
    }

    async runFromUpload(corretorId: string, properties: PropertyItem[]) {
        console.log(`🤖 Starting Automation from Upload (${properties.length} properties)`);

        const automation = await prisma.automation.create({
            data: {
                corretor_id: corretorId,
                tipo: 'manual', // Upload is always manual
                status: 'running',
                inicio: new Date()
            }
        });

        try {
            return await this.processProperties(properties, automation.id, corretorId);
        } catch (error: any) {
            console.error('❌ Automation Error:', error);
            await prisma.automation.update({
                where: { id: automation.id },
                data: {
                    status: 'failed',
                    fim: new Date(),
                    erro: error.message
                }
            });
            throw error;
        }
    }

    private async processProperties(properties: PropertyItem[], automationId: string, corretorId: string) {
        // 4. Save/Update in Database
        for (const prop of properties) {
            // Upsert Owner
            let owner = await prisma.owner.findFirst({
                where: { nome: prop.proprietario } // Simple matching, idealized
            });

            if (!owner) {
                // Try to create owner
                owner = await prisma.owner.create({
                    data: {
                        nome: prop.proprietario,
                        telefone: normalizePhone(prop.telefone)
                    }
                });
            } else {
                // Update phone if needed
                if (prop.telefone) {
                    await prisma.owner.update({
                        where: { id: owner.id },
                        data: { telefone: normalizePhone(prop.telefone) }
                    });
                }
            }

            // Upsert Property
            await prisma.property.upsert({
                where: { vista_id: prop.vista_id },
                update: {
                    dias_desatualizado: prop.dias_desatualizado,
                    owner_id: owner.id,
                    extraido_em: new Date(),
                    status: 'desatualizado'
                },
                create: {
                    vista_id: prop.vista_id,
                    endereco_completo: prop.endereco,
                    rua_condominio: prop.endereco.split(',')[0], // Simple heuristic logic
                    dias_desatualizado: prop.dias_desatualizado,
                    owner_id: owner.id,
                    extraido_em: new Date(),
                    status: 'desatualizado'
                }
            });
        }

        // 5. Group by Owner (logic from prompt)
        // We need to fetch from DB or use the in-memory properties with Owner relation
        // Using in-memory is faster for the loop
        const groupedByOwner: Record<string, PropertyItem[]> = {};

        for (const prop of properties) {
            if (!groupedByOwner[prop.proprietario]) {
                groupedByOwner[prop.proprietario] = [];
            }
            groupedByOwner[prop.proprietario].push(prop);
        }

        // 6. Get Corretor Info
        const corretor = await prisma.user.findUnique({ where: { id: corretorId } });
        if (!corretor) throw new Error('Corretor not found');

        // 7. Send Messages
        let sentCount = 0;
        let failedCount = 0;

        const owners = Object.keys(groupedByOwner);

        for (const ownerName of owners) {
            const props = groupedByOwner[ownerName];
            const firstProp = props[0];
            const phone = normalizePhone(firstProp.telefone);

            // Construct Message
            const listaImoveis = props.map(p => `• ${p.endereco}`).join('\n');

            const message = `Olá, ${ownerName}! Tudo bem? Aqui é o ${corretor.nome}, da Casa Mar Imóveis.\n\nEstou atualizando nosso sistema e gostaria de confirmar as informações do(s) seu(s) imóvel(is):\n\n${listaImoveis}\n\nEle(s) ainda está(ão) disponível(is)? E qual seria o valor atualizado para anúncio?\n\nObrigado! Fico no aguardo 😊`;

            // Send
            const result = await wahaService.sendText(phone, message);

            // Get Owner ID from DB for the message record
            const dbOwner = await prisma.owner.findFirst({ where: { nome: ownerName } });

            // Save Message Record
            const msgRecord = await prisma.message.create({
                data: {
                    owner_id: dbOwner?.id,
                    corretor_id: corretor.id,
                    automation_id: automationId,
                    telefone_destino: phone,
                    mensagem: message,
                    status: result.success ? 'sent' : 'failed',
                    waha_message_id: result.messageId,
                    erro: result.error,
                    enviado_em: new Date()
                }
            });

            if (result.success) {
                sentCount++;
                // Create Follow Up
                await prisma.followUp.create({
                    data: {
                        owner_id: dbOwner?.id,
                        corretor_id: corretor.id,
                        message_id: msgRecord.id, // Relation
                        data_envio: new Date(),
                        // Add 7 days
                        data_follow_up: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                        status: 'pendente'
                    }
                });
            } else {
                failedCount++;
            }

            // Rate limit/Delay
            await sleep(2000);
        }

        // 8. Update Automation Status
        await prisma.automation.update({
            where: { id: automationId },
            data: {
                status: 'completed',
                fim: new Date(),
                total_imoveis: properties.length,
                total_proprietarios: owners.length,
                mensagens_enviadas: sentCount,
                mensagens_falhadas: failedCount
            }
        });

        return {
            success: true,
            stats: {
                imoveis: properties.length,
                proprietarios: owners.length,
                enviadas: sentCount,
                falhadas: failedCount
            }
        };
    }
}

export const automationService = new AutomationService();
