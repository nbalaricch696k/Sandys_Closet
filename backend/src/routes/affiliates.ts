import express from 'express';
import prisma from '../prisma';

const router = express.Router();

// Register affiliate
router.post('/register', async (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'Missing fields' });
  const code = 'AFF-' + Math.random().toString(36).slice(2, 8).toUpperCase();
  const affiliate = await prisma.affiliate.create({ data: { name, email, code } });
  res.json({ affiliate });
});

// Track click
router.post('/click', async (req, res) => {
  const { affiliateId, ip, userAgent } = req.body;
  const click = await prisma.affiliateClick.create({ data: { affiliateId, ip, userAgent } });
  res.json({ ok: true, click });
});

export default router;
