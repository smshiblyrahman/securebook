import { Response } from 'express';
import path from 'path';
import fs from 'fs';
import { AuthRequest } from '../middleware/auth.middleware';
import { upload, processImage, uploadVideo } from '../services/upload.service';

export async function uploadImageReq(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const file = req.file;
    if (!file) {
      res.status(400).json({ error: 'No file uploaded' });
      return;
    }
    const result = await processImage(file.path, userId);
    try {
      fs.unlinkSync(file.path);
    } catch {
      // ignore
    }
    res.status(201).json(result);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Upload failed' });
  }
}

export async function uploadVideoReq(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const file = req.file;
    if (!file) {
      res.status(400).json({ error: 'No file uploaded' });
      return;
    }
    const url = await uploadVideo(file.path, userId, file.originalname);
    try {
      fs.unlinkSync(file.path);
    } catch {
      // ignore
    }
    res.status(201).json({ url });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Upload failed' });
  }
}

export const uploadImageMiddleware = upload.single('file');
export const uploadVideoMiddleware = upload.single('file');
