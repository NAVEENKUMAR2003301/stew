import express from 'express';
import mongoose from 'mongoose';
import { crudRouter } from '../controllers/crud.js';
import Category from '../models/Category.js';
import Event from '../models/Event.js';
import Gallery from '../models/Gallery.js';
import Testimonial from '../models/Testimonial.js';
import Package from '../models/Package.js';
import Team from '../models/Team.js';
import authRoutes from './auth.js';
import inquiryRoutes from './inquiries.js';
import settingRoutes from './settings.js';
import statsRoutes from './stats.js';
import cloudinary from '../config/cloudinary.js';

const router = express.Router();

// ?category=<slug|id>
const categoryFilter = async (req) => {
  const c = req.query.category;
  if (!c || c === 'all') return {};
  if (mongoose.isValidObjectId(c)) return { category: c };
  const cat = await Category.findOne({ slug: c });
  return { category: cat ? cat._id : null };
};

// open http://localhost:5000/api/health/cloudinary to test your Cloudinary keys
router.get('/health/cloudinary', async (_req, res) => {
  try {
    await cloudinary.api.ping();
    res.json({ ok: true, message: 'Cloudinary connected', cloud: process.env.CLOUDINARY_CLOUD_NAME });
  } catch (e) {
    res.status(500).json({ ok: false, message: e?.error?.message || e?.message || 'Cloudinary keys are wrong or missing in .env' });
  }
});

// open http://localhost:5000/api/health/images : tests every saved photo link and shows why it fails
router.get('/health/images', async (_req, res, next) => {
  try {
    const [gallery, events, cats] = await Promise.all([
      Gallery.find().sort({ createdAt: -1 }).limit(6),
      Event.find().sort({ createdAt: -1 }).limit(3),
      Category.find().sort({ createdAt: -1 }).limit(3),
    ]);
    const withoutImage = gallery.filter((g) => !g.image?.url).length;
    const urls = [...gallery, ...events, ...cats].map((d) => d.image?.url).filter(Boolean);

    const checks = await Promise.all(
      urls.map(async (url) => {
        try {
          const r = await fetch(url, { signal: AbortSignal.timeout(10000) });
          r.body?.cancel?.();
          return { url, status: r.status, contentType: r.headers.get('content-type'), reason: r.headers.get('x-cld-error') || undefined };
        } catch (e) {
          return { url, status: 'FAILED', reason: e.message };
        }
      })
    );
    res.json({ galleryItems: gallery.length, galleryItemsWithoutImage: withoutImage, checks });
  } catch (e) {
    next(e);
  }
});

router.use('/auth', authRoutes);
router.use('/inquiries', inquiryRoutes);
router.use('/settings', settingRoutes);
router.use('/stats', statsRoutes);

router.use(
  '/categories',
  crudRouter(Category, {
    folder: 'categories',
    slugFrom: 'name',
    sort: { order: 1, name: 1 },
    jsonFields: ['features'],
    boolFields: ['active'],
    numberFields: ['order'],
    publicFilter: { active: true },
    beforeDelete: async (doc) =>
      (await Event.exists({ category: doc._id })) ? 'This category still has events. Delete or move them first.' : null,
  })
);

router.use(
  '/events',
  crudRouter(Event, {
    folder: 'events',
    slugFrom: 'title',
    populate: { path: 'category', select: 'name slug' },
    sort: { eventDate: -1, createdAt: -1 },
    jsonFields: ['highlights'],
    boolFields: ['featured', 'published'],
    numberFields: ['guests'],
    dateFields: ['eventDate'],
    publicFilter: { published: true },
    filter: async (req) => {
      const f = await categoryFilter(req);
      if (req.query.featured === 'true') f.featured = true;
      if (req.query.search) f.title = { $regex: String(req.query.search).slice(0, 60), $options: 'i' };
      return f;
    },
  })
);

router.use(
  '/gallery',
  crudRouter(Gallery, {
    folder: 'gallery',
    requireImage: true,
    populate: { path: 'category', select: 'name slug' },
    sort: { order: 1, createdAt: -1 },
    numberFields: ['order'],
    filter: categoryFilter,
  })
);

router.use(
  '/testimonials',
  crudRouter(Testimonial, {
    folder: 'testimonials',
    boolFields: ['published'],
    numberFields: ['rating'],
    publicFilter: { published: true },
  })
);

router.use(
  '/packages',
  crudRouter(Package, {
    folder: 'packages',
    sort: { order: 1 },
    jsonFields: ['features'],
    boolFields: ['popular'],
    numberFields: ['order'],
  })
);

router.use('/team', crudRouter(Team, { folder: 'team', sort: { order: 1 }, numberFields: ['order'] }));

export default router;