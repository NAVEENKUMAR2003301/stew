import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    title: { type: String, default: '' },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    image: { url: String, publicId: String },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Gallery', schema);
