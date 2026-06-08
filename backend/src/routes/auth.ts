import express from 'express';
import prisma from '../prisma';
import { hashPassword, comparePassword } from '../utils/hash';
import { signToken, verifyToken } from '../utils/jwt';

const router = express.Router();

router.post('/register', async (req, res) => {
  const { email, password, name } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Missing fields' });
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return res.status(400).json({ error: 'User exists' });
  const hashed = await hashPassword(password);
  const user = await prisma.user.create({ data: { email, password: hashed, name } });
  // create token
  const token = signToken({ userId: user.id });
  res.cookie(process.env.COOKIE_NAME || 'sc_session', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax' });
  return res.json({ user: { id: user.id, email: user.email, name: user.name } });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Missing fields' });
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(400).json({ error: 'Invalid credentials' });
  const ok = await comparePassword(password, user.password);
  if (!ok) return res.status(400).json({ error: 'Invalid credentials' });
  const token = signToken({ userId: user.id });
  res.cookie(process.env.COOKIE_NAME || 'sc_session', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax' });
  return res.json({ user: { id: user.id, email: user.email, name: user.name } });
});

router.post('/logout', (_req, res) => {
  res.clearCookie(process.env.COOKIE_NAME || 'sc_session');
  res.json({ ok: true });
});

router.get('/me', async (req, res) => {
  const token = req.cookies[process.env.COOKIE_NAME || 'sc_session'];
  if (!token) return res.status(401).json({ error: 'Not authenticated' });
  const data = verifyToken(token);
  if (!data) return res.status(401).json({ error: 'Invalid token' });
  const user = await prisma.user.findUnique({ where: { id: data.userId }, select: { id: true, email: true, name: true, role: true, emailVerified: true, profileImage: true, createdAt: true } });
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ user });
});

export default router;
