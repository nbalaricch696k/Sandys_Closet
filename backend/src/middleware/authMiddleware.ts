import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import prisma from '../prisma';

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies[process.env.COOKIE_NAME || 'sc_session'];
  if (!token) return res.status(401).json({ error: 'Not authenticated' });
  const data = verifyToken(token);
  if (!data) return res.status(401).json({ error: 'Invalid token' });
  (req as any).userId = data.userId;
  next();
}

export async function requireAdmin(req: Request, res: Response, next: NextFunction) {
  await requireAuth(req, res, async () => {
    const userId = (req as any).userId;
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user || (user.role !== 'admin' && user.role !== 'superadmin')) {
      return res.status(403).json({ error: 'Admin role required' });
    }
    next();
  });
}

export async function requireSuperAdmin(req: Request, res: Response, next: NextFunction) {
  await requireAuth(req, res, async () => {
    const userId = (req as any).userId;
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user || user.role !== 'superadmin') {
      return res.status(403).json({ error: 'Super admin required' });
    }
    next();
  });
}
