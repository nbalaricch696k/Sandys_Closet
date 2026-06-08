import express from 'express';
import prisma from '../prisma';
import { requireAdmin } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/overview', requireAdmin, async (_req, res) => {
  const revenue = await prisma.order.aggregate({ _sum: { total: true } });
  const totalRevenue = revenue._sum.total || 0;
  const orders = await prisma.order.count();
  const customers = await prisma.user.count();
  const repeatCustomers = await prisma.order.groupBy({ by: ['userId'], _count: { _all: true }, having: { _count: { _all: { gt: 1 } } }, take: 100 }).then(r => r.length);
  const abandonedCarts = await prisma.savedCart.count();
  res.json({ totalRevenue, orders, customers, repeatCustomers, abandonedCarts });
});

router.get('/forecast', requireAdmin, async (_req, res) => {
  const recent = await prisma.order.findMany({ orderBy: { createdAt: 'desc' }, take: 30 });
  const total = recent.reduce((sum, order) => sum + order.total, 0);
  const forecast = total * 1.1;
  res.json({ forecast, period: '30d', trend: 'positive', source: recent.length });
});

export default router;
