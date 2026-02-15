import { Request, Response } from 'express';
import * as authService from '../services/auth.service';
import { z } from 'zod';

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
  first_name: z.string().min(1).max(100),
  last_name: z.string().min(1).max(100),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const refreshSchema = z.object({
  refreshToken: z.string().min(1),
});

export async function register(req: Request, res: Response): Promise<void> {
  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Validation failed', details: parsed.error.flatten() });
      return;
    }
    const result = await authService.register(parsed.data);
    res.status(201).json(result);
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Registration failed';
    if (msg === 'Email already registered') {
      res.status(409).json({ error: msg });
      return;
    }
    res.status(500).json({ error: msg });
  }
}

export async function login(req: Request, res: Response): Promise<void> {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Validation failed', details: parsed.error.flatten() });
      return;
    }
    const result = await authService.login(parsed.data);
    res.json(result);
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Login failed';
    if (msg === 'Invalid email or password') {
      res.status(401).json({ error: msg });
      return;
    }
    res.status(500).json({ error: msg });
  }
}

export async function refreshToken(req: Request, res: Response): Promise<void> {
  try {
    const parsed = refreshSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Validation failed', details: parsed.error.flatten() });
      return;
    }
    const result = await authService.refreshToken(parsed.data.refreshToken);
    res.json(result);
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Refresh failed';
    res.status(401).json({ error: msg });
  }
}
