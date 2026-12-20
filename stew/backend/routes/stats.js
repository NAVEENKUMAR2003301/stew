import express from 'express';
import { protect } from '../middleware/auth.js';
import Event from '../models/Event.js';
import Category from '../models/Category.js';
import Gallery from '../models/Gallery.js';
import Testimonial from '../models/Testimonial.js';
import Inquiry from '../models/Inquiry.js';

const router = express.Router();

router.get('/', protect, async (_req, res, next) => {
  try {
    const [events, categories, gallery, testimonials, inquiries, newInquiries, recent] = await Promise.all([
      Event.countDocuments(),
      Category.countDocuments(),
      Gallery.countDocuments(),
      Testimonial.countDocuments(),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: 'new' }),
      Inquiry.find().sort({ createdAt: -1 }).limit(6),
    ]);
    const byStatus = await Inquiry.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
    res.json({ events, categories, gallery, testimonials, inquiries, newInquiries, recent, byStatus });
  } catch (e) {
    next(e);
  }
});

export default router;
