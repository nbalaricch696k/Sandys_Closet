import express from 'express';
import prisma from '../prisma';
import { requireAuth } from '../middleware/authMiddleware';

const router = express.Router();

// Get outfit by id
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  const outfit = await prisma.outfit.findUnique({ where: { id }, include: { items: true } });
  if (!outfit) return res.status(404).json({ error: 'Not found' });
  res.json({ outfit });
});

// Get outfits that include a product (for Shop The Look on product pages)
router.get('/for-product/:productId', async (req, res) => {
  const { productId } = req.params;
  const outfits = await prisma.outfit.findMany({ where: { items: { some: { productId } } }, include: { items: true }, take: 12 });
  res.json({ outfits });
});

// Create outfit (admin)
router.post('/', requireAuth, async (req, res) => {
  // TODO: check admin role
  const { title, slug, description, tags, items, featured, seasonal } = req.body;
  const outfit = await prisma.outfit.create({ data: { title, slug, description, tags: tags || [], featured: !!featured, seasonal, items: { create: items || [] } } });
  res.json({ outfit });
});

// Save outfit for user
router.post('/:id/save', requireAuth, async (req, res) => {
  const { id } = req.params;
  const userId = (req as any).userId as string;
  await prisma.outfitSave.create({ data: { userId, outfitId: id } });
  res.json({ ok: true });
});

export default router;
