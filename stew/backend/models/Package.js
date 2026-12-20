import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    price: { type: String, default: 'Custom' }, // free text: "Starts at ₹75,000"
    description: { type: String, default: '' },
    features: [String],
    popular: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    image: { url: String, publicId: String },
  },
  { timestamps: true }
);

export default mongoose.model('Package', schema);
