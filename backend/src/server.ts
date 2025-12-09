import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import prisma from './config/database';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

import authRoutes from './routes/auth.routes';
import automationRoutes from './routes/automation.routes';

app.use('/auth', authRoutes);
app.use('/automations', automationRoutes);


// Basic health check
app.get('/', (req, res) => {
    res.json({ message: 'Casamar Automation API Running', timestamp: new Date() });
});

// Start server
const startServer = async () => {
    try {
        await prisma.$connect();
        console.log('✅ Database connected successfully');

        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('❌ Database connection failed:', error);
        process.exit(1);
    }
};

startServer();
