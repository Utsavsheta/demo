import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import authRoutes from './routes/authRoutes';
import uploadRoutes from './routes/uploadRoutes';
import tryOnRoutes from './routes/tryOnRoutes';
import { authMiddleware } from './middleware/authMiddleware';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.use('/auth', authRoutes);
app.use('/upload', authMiddleware, uploadRoutes);
app.use('/', authMiddleware, tryOnRoutes);

app.get('/health', (_req, res) => res.json({ ok: true }));

const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
