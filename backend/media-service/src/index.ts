import express from 'express';
import cors from 'cors';
import { authMiddleware } from './middleware/auth.middleware';
import * as mediaController from './controllers/media.controller';

const app = express();
const PORT = parseInt(process.env.PORT || '3007', 10);

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'media-service', timestamp: new Date().toISOString() });
});

app.post(
  '/api/media/image',
  authMiddleware,
  mediaController.uploadImageMiddleware,
  mediaController.uploadImageReq
);
app.post(
  '/api/media/video',
  authMiddleware,
  mediaController.uploadVideoMiddleware,
  mediaController.uploadVideoReq
);

app.use((_req, res) => res.status(404).json({ error: 'Not Found' }));

app.listen(PORT, () => console.log(`Media service on ${PORT}`));
