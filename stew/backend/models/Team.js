import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, default: '' },
    bio: { type: String, default: '' },
    image: { url: String, publicId: String },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Team', schema);
