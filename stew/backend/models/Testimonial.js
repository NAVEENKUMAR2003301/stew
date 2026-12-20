import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    eventType: { type: String, default: '' },
    message: { type: String, required: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    image: { url: String, publicId: String },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Testimonial', schema);
