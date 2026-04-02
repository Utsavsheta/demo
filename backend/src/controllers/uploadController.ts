import { Request, Response } from 'express';

export const uploadImage = (req: Request, res: Response) => {
  if (!req.file) return res.status(400).json({ error: 'File missing' });
  const folder = req.path.includes('person') ? 'person' : 'clothing';
  return res.json({ path: `/uploads/${folder}/${req.file.filename}` });
};
