import express from 'express';
import prisma from '../prisma';
import { requireAuth } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/', requireAuth, async (req, res) => {
  const userId = (req as any).userId;
  const boards = await prisma.outfitBoard.findMany({ where: { userId }, include: { items: true } });
  res.json({ boards });
});

router.post('/', requireAuth, async (req, res) => {
  const userId = (req as any).userId;
  const { name, occasion } = req.body;
  const board = await prisma.outfitBoard.create({ data: { userId, name, occasion } });
  res.json({ board });
});

router.post('/:id/items', requireAuth, async (req, res) => {
  const { id } = req.params;
  const userId = (req as any).userId;
  const { productId, outfitId, role, notes } = req.body;
  const board = await prisma.outfitBoard.findUnique({ where: { id } });
  if (!board || board.userId !== userId) return res.status(404).json({ error: 'Board not found' });
  const item = await prisma.outfitBoardItem.create({ data: { boardId: id, productId, outfitId, role, notes } });
  res.json({ item });
});

export default router;
