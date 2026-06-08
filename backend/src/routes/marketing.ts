import express from 'express';
import { requireAdmin } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/generate', requireAdmin, async (req, res) => {
  const { type, prompt } = req.body;
  if (!type) return res.status(400).json({ error: 'Type required' });
  const text = `Generated ${type} content for prompt: ${prompt || 'n/a'}. Edit before publishing.`;
  res.json({ type, prompt, generated: text });
});

export default router;
