import { Request, Response } from 'express';
import { automationService } from '../services/automationService';
import prisma from '../config/database';

export const runAutomation = async (req: Request, res: Response) => {
    try {
        const { userId } = req; // From auth middleware
        const { isManual } = req.body;

        if (!userId) {
            return res.status(401).json({ error: 'User not authenticated' });
        }

        // Run in background (async) so we don't timeout HTTP request?
        // User interface usually wants a "Started" response.
        // However, for debugging we might want await. 
        // Given the complexity (headless browser), it takes time. 
        // I will return "Started" and let it run.

        // We should probably check if one is already running?
        // For MVP, just fire it.

        automationService.run(userId, isManual).then(result => {
            console.log('✅ Automation completed in background', result);
        }).catch(err => {
            console.error('❌ Automation failed in background', err);
        });

        return res.status(202).json({ message: 'Automation started successfully' });
    } catch (error: any) {
        return res.status(500).json({ error: error.message });
    }
};

export const getHistory = async (req: Request, res: Response) => {
    try {
        const history = await prisma.automation.findMany({
            orderBy: { created_at: 'desc' },
            take: 20,
            include: { corretor: { select: { nome: true } } }
        });
        return res.json(history);
    } catch (error) {
        return res.status(500).json({ error: 'Internal server error' });
    }
};

export const getStatus = async (req: Request, res: Response) => {
    // Check if any is 'running'
    const running = await prisma.automation.findFirst({
        where: { status: 'running' }
    });
    return res.json({ running: !!running, current: running });
}
