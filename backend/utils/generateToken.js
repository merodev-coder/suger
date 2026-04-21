import jwt from 'jsonwebtoken';

export function generateToken(payload, secret, expiresIn = '7d') {
  const s = secret || process.env.JWT_SECRET;
  if (!s) {
    throw new Error('JWT_SECRET is required');
  }
  return jwt.sign(payload, s, { expiresIn });
}
