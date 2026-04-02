import { Router } from 'express';
import { uploadImage } from '../controllers/uploadController';
import { clothingUpload, personUpload } from '../utils/storage';

const router = Router();
router.post('/person', personUpload.single('image'), uploadImage);
router.post('/clothing', clothingUpload.single('image'), uploadImage);

export default router;
