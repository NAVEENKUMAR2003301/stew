import mongoose from 'mongoose';

const imageSchema = new mongoose.Schema({ url: String, publicId: String }, { _id: false });

// "Event" = a completed / showcased event (portfolio item)
const schema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    summary: { type: String, default: '' },
    description: { type: String, default: '' },
    location: { type: String, default: '' },
    eventDate: { type: Date },
    guests: { type: Number, default: 0 },
    duration: { type: String, default: '' }, // e.g. "3 days"
    theme: { type: String, default: '' },
    highlights: [String],
    image: imageSchema, // cover
    images: [imageSchema], // gallery
    videoUrl: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Event', schema);
