import express from 'express';
import rateLimit from 'express-rate-limit';
import Inquiry from '../models/Inquiry.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

const limiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 15,
  message: { message: 'Too many requests. Please try again later.' },
});

// public: submit an enquiry
router.post('/', limiter, async (req, res, next) => {
  try {
    const { name, email, phone, eventType, eventDate, guests, budget, location, message } = req.body;
    if (!name || !email || !phone) {
      return res.status(400).json({ message: 'Name, email and phone are required' });
    }
    const doc = await Inquiry.create({ name, email, phone, eventType, eventDate, guests, budget, location, message });
    res.status(201).json({ message: 'Thank you! We will contact you shortly.', id: doc._id });
  } catch (e) {
    next(e);
  }
});

// admin
router.get('/', protect, async (req, res, next) => {
  try {
    const filter = req.query.status && req.query.status !== 'all' ? { status: req.query.status } : {};
    res.json(await Inquiry.find(filter).sort({ createdAt: -1 }));
  } catch (e) {
    next(e);
  }
});

router.put('/:id', protect, async (req, res, next) => {
  try {
    const { status, note } = req.body;
    const doc = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { ...(status && { status }), ...(note !== undefined && { note }) },
      { new: true, runValidators: true }
    );
    if (!doc) return res.status(404).json({ message: 'Not found' });
    res.json(doc);
  } catch (e) {
    next(e);
  }
});

router.delete('/:id', protect, async (req, res, next) => {
  try {
    await Inquiry.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (e) {
    next(e);
  }
});

export default router;
