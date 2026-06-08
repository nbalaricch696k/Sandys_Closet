import express from 'express';
import prisma from '../prisma';
import { requireAuth, requireAdmin } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/', requireAuth, async (req, res) => {
  const userId = (req as any).userId;
  const reservations = await prisma.reservation.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } });
  res.json({ reservations });
});

router.post('/', requireAuth, async (req, res) => {
  const userId = (req as any).userId;
  const { items, total, expiresInMinutes } = req.body;
  const rule = await prisma.reservationRule.findFirst();
  const duration = expiresInMinutes || rule?.durationMinutes || 30;
  const expireAt = new Date(Date.now() + duration * 60000);
  const reservation = await prisma.reservation.create({ data: { userId, items: JSON.stringify(items || []), total, expireAt } });
  res.json({ reservation });
});

router.get('/rules', requireAdmin, async (_req, res) => {
  const rules = await prisma.reservationRule.findMany();
  res.json({ rules });
});

export default router;
