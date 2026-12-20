import 'dotenv/config';
import dns from 'dns';
import mongoose from 'mongoose';
import Admin from './models/Admin.js';

dns.setServers(['8.8.8.8', '1.1.1.1']);

const email = (process.env.ADMIN_EMAIL || 'admin@evora.com').toLowerCase();
const password = process.env.ADMIN_PASSWORD || 'Admin@12345';

await mongoose.connect(process.env.MONGO_URI);
await Admin.deleteMany({});
await Admin.create({ name: 'Admin', email, password });
console.log(`Admin reset. Login with: ${email} / ${password}`);
await mongoose.disconnect();