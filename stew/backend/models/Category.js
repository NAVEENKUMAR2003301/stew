import mongoose from 'mongoose';

// "Category" = a type of event the company does (Wedding, Birthday, Corporate ...)
const schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    tagline: { type: String, default: '' },
    description: { type: String, default: '' },
    image: { url: String, publicId: String },
    features: [String], // what we do in this event type
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Category', schema);
