import express from 'express';
import Setting from '../models/Setting.js';
import { protect } from '../middleware/auth.js';
import { uploadImages } from '../middleware/upload.js';
import { uploadBuffer, destroyImage } from '../utils/cloudinaryUpload.js';

const router = express.Router();

const getMain = async () => (await Setting.findOne({ key: 'main' })) || (await Setting.create({ key: 'main' }));

router.get('/', async (_req, res, next) => {
  try {
    res.json(await getMain());
  } catch (e) {
    next(e);
  }
});

router.put('/', protect, uploadImages, async (req, res, next) => {
  try {
    const doc = await getMain();
    const body = { ...req.body };
    if (typeof body.stats === 'string') {
      try {
        body.stats = JSON.parse(body.stats);
      } catch {
        delete body.stats;
      }
    }
    delete body.key;
    const file = req.files?.image?.[0];
    if (file) {
      await destroyImage(doc.heroImage?.publicId);
      body.heroImage = await uploadBuffer(file, 'site');
    }
    doc.set(body);
    await doc.save();
    res.json(doc);
  } catch (e) {
    next(e);
  }
});

export default router;
