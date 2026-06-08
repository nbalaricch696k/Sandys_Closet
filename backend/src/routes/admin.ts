import express from 'express';
import prisma from '../prisma';
import { requireAuth } from '../middleware/authMiddleware';

const router = express.Router();

// Admin health
router.get('/health', requireAuth, async (req, res) => {
  // Simple check - in real app check admin role
  res.json({ ok: true });
});

// Dashboard summary
router.get('/dashboard', requireAuth, async (_req, res) => {
  const totalSales = await prisma.order.aggregate({ _sum: { total: true } });
  const orders = await prisma.order.count();
  const customers = await prisma.user.count();
  res.json({ totalSales: totalSales._sum.total || 0, orders, customers });
});

export default router;
