import mongoose from 'mongoose';

// Single document (key: "main") holding editable site info
const schema = new mongoose.Schema(
  {
    key: { type: String, default: 'main', unique: true },
    brandName: { type: String, default: 'Evora Events' },
    tagline: { type: String, default: 'Every celebration, beautifully orchestrated.' },
    heroTitle: { type: String, default: 'Grand Events. Seamlessly Orchestrated.' },
    heroSubtitle: {
      type: String,
      default:
        'Weddings, birthdays, corporate galas, concerts and more — we plan, design and deliver celebrations people remember for life.',
    },
    heroImage: { url: String, publicId: String },
    phone: { type: String, default: '+91 98765 43210' },
    whatsapp: { type: String, default: '919876543210' },
    email: { type: String, default: 'hello@evora.com' },
    address: { type: String, default: '12, Royal Plaza, Madurai, Tamil Nadu, India' },
    mapEmbed: { type: String, default: '' },
    instagram: { type: String, default: '' },
    facebook: { type: String, default: '' },
    youtube: { type: String, default: '' },
    stats: {
      events: { type: Number, default: 850 },
      years: { type: Number, default: 12 },
      clients: { type: Number, default: 700 },
      cities: { type: Number, default: 25 },
    },
  },
  { timestamps: true }
);

export default mongoose.model('Setting', schema);
