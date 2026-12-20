import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    eventType: { type: String, default: '' },
    eventDate: { type: String, default: '' },
    guests: { type: String, default: '' },
    budget: { type: String, default: '' },
    location: { type: String, default: '' },
    message: { type: String, default: '' },
    status: { type: String, enum: ['new', 'contacted', 'booked', 'closed'], default: 'new' },
    note: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Inquiry', schema);
