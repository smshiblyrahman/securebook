import { v4 as uuidv4 } from 'uuid';
import { minioClient, BUCKET, ensureBucket } from '../config/storage';
import sharp from 'sharp';
import type { Express } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

const uploadDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => cb(null, `${uuidv4()}${path.extname(file.originalname) || '.bin'}`),
});

export const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 },
});

export async function uploadToMinio(
  localPath: string,
  objectName: string,
  contentType: string
): Promise<string> {
  await ensureBucket();
  await minioClient.fPutObject(BUCKET, objectName, localPath, { 'Content-Type': contentType });
  const url = await minioClient.presignedGetObject(BUCKET, objectName, 7 * 24 * 60 * 60);
  return url.split('?')[0] || url;
}

export async function processImage(localPath: string, userId: string): Promise<{ url: string; thumbUrl?: string }> {
  const name = path.basename(localPath);
  const thumbName = `thumb_${name}`;
  const thumbPath = path.join(path.dirname(localPath), thumbName);
  await sharp(localPath)
    .resize(400, 400, { fit: 'cover' })
    .toFile(thumbPath);
  const objectName = `users/${userId}/images/${name}`;
  const thumbObjectName = `users/${userId}/images/${thumbName}`;
  const contentType = 'image/jpeg';
  const url = await uploadToMinio(localPath, objectName, contentType);
  const thumbUrl = await uploadToMinio(thumbPath, thumbObjectName, contentType);
  try {
    fs.unlinkSync(thumbPath);
  } catch {
    // ignore
  }
  return { url, thumbUrl };
}

export async function uploadVideo(localPath: string, userId: string, originalName: string): Promise<string> {
  const ext = path.extname(originalName) || '.mp4';
  const objectName = `users/${userId}/videos/${uuidv4()}${ext}`;
  const contentType = 'video/mp4';
  return uploadToMinio(localPath, objectName, contentType);
}
