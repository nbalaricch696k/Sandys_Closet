import express from 'express';
import prisma from '../prisma';

const router = express.Router();

// GET /api/recommendations/:userId? - returns simple recommendations
router.get('/:userId?', async (req, res) => {
  const { userId } = req.params;
  // Simple placeholder logic: return top 8 products by rating
  const products = await prisma.product.findMany({ orderBy: { rating: 'desc' }, take: 8 });
  res.json({ products });
});

export default router;
