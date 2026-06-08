import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';
import recommendationsRoutes from './routes/recommendations';
import mediaRoutes from './routes/media';
import affiliatesRoutes from './routes/affiliates';
import adminRoutes from './routes/admin';
import outfitsRoutes from './routes/outfits';
import aiStylistRoutes from './routes/aiStylist';
import walletRoutes from './routes/wallet';
import marketingRoutes from './routes/marketing';
import analyticsRoutes from './routes/analytics';
import reorderRoutes from './routes/reorder';
import outfitBoardsRoutes from './routes/outfitBoards';
import reservationsRoutes from './routes/reservations';
import emergencyRoutes from './routes/emergency';

dotenv.config();

const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/recommendations', recommendationsRoutes);
app.use('/api/media', mediaRoutes);
app.use('/api/affiliates', affiliatesRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/outfits', outfitsRoutes);
app.use('/api/ai', aiStylistRoutes);
app.use('/api/wallet', walletRoutes);
app.use('/api/marketing', marketingRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/reorder', reorderRoutes);
app.use('/api/outfit-boards', outfitBoardsRoutes);
app.use('/api/reservations', reservationsRoutes);
app.use('/api/emergency', emergencyRoutes);

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.listen(process.env.PORT || 4000, () => console.log('Backend running on port', process.env.PORT || 4000));
