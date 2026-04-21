import { generateToken } from '../utils/generateToken.js';
import { z } from 'zod';

const loginSchema = z.object({
  username: z.string().min(1).max(50),
  password: z.string().min(1).max(100),
});

export async function login(req, res, next) {
  try {
    const { username, password } = loginSchema.parse(req.body);
    
    // Simple plain text comparison from .env
    if (username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD) {
      return res.json({ success: true, authenticated: true });
    }
    
    return res.status(401).json({ error: 'Invalid credentials' });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid input', details: err.errors });
    }
    next(err);
  }
}
