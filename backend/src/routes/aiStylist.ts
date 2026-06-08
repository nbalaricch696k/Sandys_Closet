import express from 'express';
import prisma from '../prisma';

const router = express.Router();

// POST /api/ai/stylize
// body: { prompt?: string, productId?: string, occasion?: string }
router.post('/stylize', async (req, res) => {
  const { prompt, productId, occasion } = req.body;

  // Store-first logic: find matching products by category, tags, color
  let recommended: any[] = [];

  if (productId) {
    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (product) {
      // Find products in same category or with overlapping tags
      const tagMatches = await prisma.product.findMany({ where: { OR: [ { categoryId: product.categoryId ? product.categoryId : undefined }, { tags: { hasSome: product.tags || [] } } ] }, take: 8 });
      recommended = tagMatches;
    }
  }

  // If still not enough, add top-rated products
  if (recommended.length < 6) {
    const top = await prisma.product.findMany({ orderBy: { rating: 'desc' }, take: 8 });
    // merge keeping unique ids
    const map = new Map(recommended.map((p:any)=>[p.id,p]));
    for (const p of top) map.set(p.id,p);
    recommended = Array.from(map.values()).slice(0,8);
  }

  // Prepare 'suggested' conceptual items if some roles are missing
  const roles = ['dress','shoes','bag','jewelry','outerwear','accessory'];
  const presentRoles = new Set<string>();
  // naive mapping: check product names for role keywords
  for (const p of recommended) {
    const name = (p.name || '').toLowerCase();
    if (name.includes('shoe')||name.includes('heel')) presentRoles.add('shoes');
    if (name.includes('bag')||name.includes('clutch')) presentRoles.add('bag');
    if (name.includes('jew')||name.includes('neck')||name.includes('ring')) presentRoles.add('jewelry');
    if (name.includes('coat')||name.includes('jacket')) presentRoles.add('outerwear');
  }

  const suggestions: any[] = [];
  for (const r of roles) {
    if (!presentRoles.has(r)) {
      suggestions.push({ role: r, suggestion: `Suggested styling item (currently not available in our store): ${r}` });
    }
  }

  res.json({ recommended, suggestions, note: 'Store-first recommendations returned; missing roles shown as suggested items.' });
});

export default router;
