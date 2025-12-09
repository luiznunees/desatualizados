import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../config/database';
import { z } from 'zod';

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string(),
});

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = loginSchema.parse(req.body);

        const user = await prisma.user.findUnique({ where: { email } });

        if (!user) {
            return res.status(401).json({ error: 'User not found' });
        }

        const isValidPassword = await bcrypt.compare(password, user.senha_hash);

        if (!isValidPassword) {
            return res.status(401).json({ error: 'Invalid password' });
        }

        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET as string,
            { expiresIn: process.env.JWT_EXPIRES_IN || '1d' } as jwt.SignOptions
        );

        // Remove password from response
        const { senha_hash, ...userWithoutPassword } = user;

        return res.json({
            user: userWithoutPassword,
            token,
        });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        return res.status(500).json({ error: 'Internal server error' });
    }
};

export const register = async (req: Request, res: Response) => {
    // For MVP initialization or Admin creation
    try {
        const { nome, email, whatsapp, password, role } = req.body;

        const exists = await prisma.user.findUnique({ where: { email } });
        if (exists) return res.status(400).json({ error: 'User already exists' });

        const hash = await bcrypt.hash(password, 12);

        const user = await prisma.user.create({
            data: {
                nome,
                email,
                whatsapp,
                senha_hash: hash,
                role: role || 'corretor'
            }
        });

        return res.status(201).json({ id: user.id, email: user.email });
    } catch (error) {
        return res.status(500).json({ error: 'Error creating user' });
    }
}
