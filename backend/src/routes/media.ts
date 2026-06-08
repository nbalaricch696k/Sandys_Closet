import express from 'express';
import prisma from '../prisma';

const router = express.Router();

// List media assets
router.get('/', async (_req, res) => {
  const assets = await prisma.mediaAsset.findMany({ orderBy: { createdAt: 'desc' }, take: 50 });
  res.json({ assets });
});

// Create placeholder for upload (actual Cloudinary upload done on client or via signed url)
router.post('/', async (req, res) => {
  const { filename, url, type, folder } = req.body;
  const asset = await prisma.mediaAsset.create({ data: { filename, url, type, folder } });
  res.json({ asset });
});

export default router;
