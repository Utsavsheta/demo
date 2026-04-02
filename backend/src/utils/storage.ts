import path from 'path';
import multer from 'multer';
import { v4 as uuid } from 'uuid';

const createStorage = (folder: string) =>
  multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, path.join(__dirname, '../../uploads', folder)),
    filename: (_req, file, cb) => cb(null, `${uuid()}-${file.originalname.replace(/\s+/g, '-')}`)
  });

const imageFilter: multer.Options['fileFilter'] = (_req, file, cb) => {
  if (file.mimetype.startsWith('image/')) cb(null, true);
  else cb(new Error('Only image files are allowed'));
};

export const personUpload = multer({ storage: createStorage('person'), limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: imageFilter });
export const clothingUpload = multer({ storage: createStorage('clothing'), limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: imageFilter });
