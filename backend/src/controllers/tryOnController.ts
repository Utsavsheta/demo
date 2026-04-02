import { Request, Response } from 'express';
import { generateTryOn } from '../services/aiService';
import { db } from '../services/db';

export const createTryOn = async (req: Request, res: Response) => {
  const { personImage, clothingImage } = req.body;
  if (!personImage || !clothingImage) return res.status(400).json({ error: 'Missing images' });

  const resultImage = await generateTryOn(personImage, clothingImage);
  const record = db.createHistory({
    userId: req.userId!,
    personImage,
    clothingImage,
    resultImage
  });
  return res.json(record);
};

export const getHistory = (req: Request, res: Response) => {
  return res.json(db.listHistory(req.userId!));
};

export const deleteHistory = (req: Request, res: Response) => {
  db.deleteHistory(req.userId!, String(req.params.id));
  return res.json({ ok: true });
};
