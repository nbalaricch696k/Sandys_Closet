import express from 'express';
import prisma from '../prisma';
import { requireAuth } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/orders', requireAuth, async (req, res) => {
  const userId = (req as any).userId;
  const orders = await prisma.order.findMany({ where: { userId }, include: { items: true }, orderBy: { createdAt: 'desc' } });
  res.json({ orders });
});

router.post('/:orderId', requireAuth, async (req, res) => {
  const userId = (req as any).userId;
  const { orderId } = req.params;
  const order = await prisma.order.findUnique({ where: { id: orderId }, include: { items: true } });
  if (!order || order.userId !== userId) return res.status(404).json({ error: 'Order not found' });
  const savedCart = await prisma.savedCart.create({ data: { userId, items: JSON.stringify(order.items.map(item => ({ productId: item.productId, quantity: item.quantity }))) } });
  res.json({ ok: true, savedCart });
});

export default router;
