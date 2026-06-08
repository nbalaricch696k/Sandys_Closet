import express from 'express';
import prisma from '../prisma';
import { requireSuperAdmin } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/', async (_req, res) => {
  let control = await prisma.siteControl.findFirst();
  if (!control) {
    control = await prisma.siteControl.create({ data: {} });
  }
  res.json({ control });
});

router.post('/', requireSuperAdmin, async (req, res) => {
  const data = req.body;
  let control = await prisma.siteControl.findFirst();
  if (!control) {
    control = await prisma.siteControl.create({ data });
  } else {
    control = await prisma.siteControl.update({ where: { id: control.id }, data });
  }
  res.json({ control });
});

export default router;
