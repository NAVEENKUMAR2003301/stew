import 'dotenv/config';
import mongoose from 'mongoose';
import slugify from 'slugify';
import Admin from './models/Admin.js';
import Category from './models/Category.js';
import Event from './models/Event.js';
import Testimonial from './models/Testimonial.js';
import Package from './models/Package.js';
import Team from './models/Team.js';
import Setting from './models/Setting.js';

const slug = (s) => slugify(s, { lower: true, strict: true });

const categories = [
  { name: 'Weddings', tagline: 'Your love story, beautifully told', description: 'From intimate ceremonies to royal multi-day celebrations — mehendi, sangeet, haldi, reception and the big day, all under one roof.', features: ['Full wedding planning', 'Mandap & stage design', 'Mehendi, Sangeet & Haldi', 'Guest hospitality', 'Photography & film'] },
  { name: 'Engagements', tagline: 'The first chapter of forever', description: 'Elegant ring ceremonies and engagement parties with stunning decor, curated music and flawless coordination.', features: ['Ring ceremony setup', 'Floral & light decor', 'Photo corners', 'Catering coordination'] },
  { name: 'Birthday Parties', tagline: 'Every year deserves a celebration', description: 'Theme birthdays, milestone parties and surprise celebrations for kids, teens and adults.', features: ['Theme design', 'Cakes & catering', 'Games & entertainers', 'Return gifts'] },
  { name: 'Corporate Events', tagline: 'Professional, polished, powerful', description: 'Conferences, product launches, award nights, team offsites and annual days delivered with precision.', features: ['Stage & AV setup', 'Branding & signage', 'Speaker management', 'Registration desk'] },
  { name: 'Baby Showers & Naming', tagline: 'Welcoming little miracles', description: 'Seemantham, baby showers, cradle ceremonies and naming functions with warm, traditional or modern styling.', features: ['Traditional setups', 'Theme decor', 'Cradle ceremony', 'Photo booths'] },
  { name: 'Anniversaries', tagline: 'Celebrate the years together', description: 'Silver, golden or just-because — romantic dinners and grand family celebrations.', features: ['Romantic decor', 'Candlelight dinners', 'Surprise planning', 'Live music'] },
  { name: 'Concerts & Shows', tagline: 'Big stages, bigger memories', description: 'Live concerts, DJ nights, cultural shows and college fests with full stage, sound, light and crowd management.', features: ['Stage & truss', 'Sound & lighting', 'Artist management', 'Ticketing & security'] },
  { name: 'Housewarming & Puja', tagline: 'Auspicious beginnings', description: 'Griha pravesh, poojas and traditional functions arranged with devotion and detail.', features: ['Pooja arrangements', 'Traditional decor', 'Catering', 'Return gifts'] },
  { name: 'Destination Events', tagline: 'Celebrate anywhere in the world', description: 'Beach, palace, hill-station or abroad — complete logistics, travel and stay for your guests.', features: ['Venue scouting', 'Travel & stay', 'Local vendors', 'On-site team'] },
];

const events = [
  { cat: 'Weddings', title: 'Priya & Arjun — Royal Palace Wedding', location: 'Madurai, Tamil Nadu', guests: 1200, duration: '3 days', theme: 'Royal Maroon & Gold', featured: true, summary: 'A three-day royal celebration with a grand mandap, 1200 guests and a live Nadaswaram opening.', highlights: ['Floating floral mandap', 'Live Nadaswaram & Thavil', 'Drone light show', '60-dish wedding feast'] },
  { cat: 'Weddings', title: 'Meera & Karthik — Beachside Vows', location: 'Pondicherry', guests: 250, duration: '2 days', theme: 'Ivory & Sea Blue', featured: true, summary: 'A sunrise beach ceremony followed by a lantern-lit reception on the sand.', highlights: ['Sunrise ceremony', 'Lantern reception', 'Seafood banquet'] },
  { cat: 'Corporate Events', title: 'TechNova Annual Summit 2026', location: 'Chennai Trade Centre', guests: 2000, duration: '2 days', theme: 'Futuristic LED', featured: true, summary: 'Two-day summit with 40 speakers, an LED wall stage and an award night.', highlights: ['360° LED stage', '40 speakers', 'Gala award night'] },
  { cat: 'Birthday Parties', title: "Aadhya's Enchanted Garden 1st Birthday", location: 'Madurai', guests: 120, duration: '1 evening', theme: 'Enchanted Garden', featured: false, summary: 'A fairy-tale garden themed first birthday with a flower arch and kids play zone.', highlights: ['Flower arch entry', 'Kids play zone', 'Custom cake table'] },
  { cat: 'Concerts & Shows', title: 'Rhythm Nights Live Concert', location: 'Coimbatore', guests: 5000, duration: '1 night', theme: 'Neon Stage', featured: true, summary: 'A 5000-capacity live concert with a full truss stage, line-array sound and laser lights.', highlights: ['Line-array sound', 'Laser & LED lights', 'Crowd management'] },
  { cat: 'Baby Showers & Naming', title: 'Seemantham — Kavya & Rohit', location: 'Madurai', guests: 180, duration: '1 day', theme: 'Traditional Pastel', featured: false, summary: 'A graceful traditional seemantham with pastel floral decor and a heartfelt family program.', highlights: ['Pastel floral decor', 'Traditional rituals', 'Family photo wall'] },
];

const testimonials = [
  { name: 'Priya & Arjun', eventType: 'Wedding', message: 'Evora turned our wedding into a dream. Every detail felt personal, and our guests are still talking about it.' },
  { name: 'Rajesh Kumar', eventType: 'Corporate Summit', message: 'Flawless execution for 2000 attendees. Professional, calm and always one step ahead.' },
  { name: 'Anitha S.', eventType: 'Birthday Party', message: 'My daughter\'s birthday looked like a fairy tale. The team handled everything so I could just enjoy.' },
  { name: 'Vignesh & Divya', eventType: 'Engagement', message: 'Warm, creative and super responsive. They understood our vision from the first meeting.' },
];

const packages = [
  { name: 'Essentials', price: 'Starts at ₹50,000', description: 'Perfect for intimate gatherings, birthdays and small functions.', features: ['Design consultation', 'Basic decor & setup', 'Vendor coordination', 'On-day team of 3'], order: 1 },
  { name: 'Signature', price: 'Starts at ₹2,00,000', description: 'Full-service planning for weddings and large celebrations.', features: ['Dedicated event manager', 'Custom theme & stage design', 'Full vendor management', 'Day-of coordination', 'Photography & film'], popular: true, order: 2 },
  { name: 'Royal Estate', price: 'Custom', description: 'Multi-day, destination or large-scale events with complete production.', features: ['Venue scouting', 'Multi-day programming', 'Guest travel & stay', 'Premium production', 'Senior team on-site'], order: 3 },
];

const team = [
  { name: 'Aarav Menon', role: 'Founder & Creative Director', bio: 'Twelve years of turning ideas into unforgettable celebrations.', order: 1 },
  { name: 'Divya Raman', role: 'Head of Weddings', bio: 'Leads our wedding studio with a love for tradition and detail.', order: 2 },
  { name: 'Karthik Subbu', role: 'Production Head', bio: 'Stages, sound, lights — he makes the big shows happen.', order: 3 },
  { name: 'Nisha Fernando', role: 'Client Experience Lead', bio: 'Your first call and your last smile — she is with you throughout.', order: 4 },
];

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected. Seeding...');

  const email = (process.env.ADMIN_EMAIL || 'admin@evora.com').toLowerCase();
  if (!(await Admin.findOne({ email }))) {
    await Admin.create({ name: 'Admin', email, password: process.env.ADMIN_PASSWORD || 'Admin@12345' });
    console.log(`Admin created: ${email}`);
  } else console.log('Admin already exists');

  await Setting.findOneAndUpdate({ key: 'main' }, { key: 'main' }, { upsert: true, setDefaultsOnInsert: true });

  if ((await Category.countDocuments()) === 0) {
    const cats = await Category.insertMany(categories.map((c, i) => ({ ...c, slug: slug(c.name), order: i + 1 })));
    const byName = Object.fromEntries(cats.map((c) => [c.name, c._id]));
    await Event.insertMany(
      events.map((e, i) => {
        const { cat, ...rest } = e;
        return { ...rest, slug: slug(e.title), category: byName[cat], eventDate: new Date(2026, 11 - i, 10), description: `${e.summary}\n\nOur team handled concept, design, vendors and live execution so the hosts could simply enjoy the moment.` };
      })
    );
    console.log('Categories & events seeded (add photos from the admin panel)');
  }
  if ((await Testimonial.countDocuments()) === 0) await Testimonial.insertMany(testimonials);
  if ((await Package.countDocuments()) === 0) await Package.insertMany(packages);
  if ((await Team.countDocuments()) === 0) await Team.insertMany(team);

  console.log('Done.');
  await mongoose.disconnect();
};

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
