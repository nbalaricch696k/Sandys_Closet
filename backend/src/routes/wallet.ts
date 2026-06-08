import express from 'express';
import prisma from '../prisma';
import { requireAuth } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/balance', requireAuth, async (req, res) => {
  const userId = (req as any).userId;
  const wallet = await prisma.storeCredit.findUnique({ where: { userId } });
  const points = await prisma.loyaltyPoints.findUnique({ where: { userId } });
  res.json({ balance: wallet?.balance || 0, loyaltyPoints: points?.points || 0 });
});

router.get('/transactions', requireAuth, async (req, res) => {
  const userId = (req as any).userId;
  const transactions = await prisma.walletTransaction.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } });
  res.json({ transactions });
});

router.post('/use', requireAuth, async (req, res) => {
  const userId = (req as any).userId;
  const { amount, orderId, description } = req.body;
  if (!amount || amount <= 0) return res.status(400).json({ error: 'Amount required' });
  const wallet = await prisma.storeCredit.findUnique({ where: { userId } });
  const balance = wallet?.balance || 0;
  if (amount > balance) return res.status(400).json({ error: 'Insufficient balance' });
  const newBalance = balance - amount;
  await prisma.storeCredit.upsert({ where: { userId }, create: { userId, balance: newBalance }, update: { balance: newBalance } });
  const transaction = await prisma.walletTransaction.create({ data: { userId, amount: -amount, type: 'store_credit', orderId, description, balanceAfter: newBalance } });
  res.json({ transaction, balance: newBalance });
});

router.post('/claim-promo', requireAuth, async (req, res) => {
  const userId = (req as any).userId;
  const { code } = req.body;
  const promo = await prisma.promotionalCredit.findUnique({ where: { code } });
  if (!promo || promo.used || (promo.expiresAt && promo.expiresAt < new Date())) return res.status(400).json({ error: 'Invalid promo' });
  if (promo.userId && promo.userId !== userId) return res.status(403).json({ error: 'Not assigned to you' });
  const wallet = await prisma.storeCredit.upsert({ where: { userId }, create: { userId, balance: promo.amount }, update: { balance: { increment: promo.amount } } });
  await prisma.promotionalCredit.update({ where: { code }, data: { used: true, userId } });
  const balanceAfter = wallet.balance;
  await prisma.walletTransaction.create({ data: { userId, amount: promo.amount, type: 'promotional', source: code, description: 'Promotional credit claimed', balanceAfter } });
  res.json({ ok: true, amount: promo.amount, balance: balanceAfter });
});

export default router;
