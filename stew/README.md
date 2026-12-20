# Evora Events — MERN Event Management Website

Responsive (mobile / tablet / laptop) website for an event company that does **all kinds of events**
(weddings, birthdays, corporate, concerts, baby showers, engagements, destination events…).

- **User side** — grand Wedora-inspired editorial design, event-type showcase, portfolio, gallery, special About page, enquiry form
- **Admin side** (`/admin`) — manage everything without touching code
- **Stack** — React + Tailwind CSS v4 (Vite) · Node/Express · MongoDB · Cloudinary (images)

```
evora/
├── backend/     Express API (MongoDB + Cloudinary + JWT admin)
└── frontend/
    ├── src/     ← copy this into YOUR existing React + Tailwind v4 project (replaces src/)
    └── .env.example
```

---

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env      # then fill in the values
npm run seed              # creates admin user + sample event types, events, packages, team
npm run dev               # API on http://localhost:5000
```

`.env` values you must fill:

| Key | What |
|---|---|
| `MONGO_URI` | Local `mongodb://127.0.0.1:27017/evora_events` or MongoDB Atlas URL |
| `JWT_SECRET` | any long random string |
| `CLOUDINARY_CLOUD_NAME / API_KEY / API_SECRET` | from cloudinary.com → Dashboard |
| `CLIENT_URL` | frontend URL (`http://localhost:5173`; comma-separate for several) |
| `ADMIN_EMAIL / ADMIN_PASSWORD` | first admin login (used by `npm run seed`) |

## 2. Frontend setup (you already have React + Tailwind v4)

1. Copy `frontend/src/*` into your project's `src/` (replace `main.jsx`, `App.jsx`, `index.css`).
   If your Tailwind v4 CSS import lives elsewhere, just keep the `@theme` block and `@layer` blocks from `index.css`.
2. Install the extra packages:
   ```bash
   npm i react-router-dom axios framer-motion lucide-react react-hot-toast
   ```
3. Create `.env` in the frontend root:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```
4. `npm run dev` → open the site. Admin: **http://localhost:5173/admin/login**

> The seed data has **no photos**. Until you upload images in the admin, elegant gradient placeholders are shown.
> Upload your **home hero image** in *Admin → Site Settings*.

---

## 3. Website flow (user side)

| Page | Route | Purpose |
|---|---|---|
| Home | `/` | Hero → ticker of event types → who we are → **event types showcase** → 5-step process → featured events → about teaser → why us → packages → testimonials → gallery strip → FAQ → CTA |
| About | `/about` | Special page: animated statement hero, scroll-lit manifesto, stats, sticky timeline, values, process, team, founder quote |
| Events (types) | `/services` | Every event type explained with what's included |
| Event type detail | `/services/:slug` | Overview, inclusions, real examples, “Plan this event” |
| Portfolio | `/portfolio` | All completed events, filter by type + search |
| Event detail | `/portfolio/:slug` | Story, meta (date/venue/guests), highlights, photo gallery + lightbox |
| Gallery | `/gallery` | Masonry photo wall with filters + lightbox |
| Contact | `/contact` | Enquiry form (saved in admin), phone/WhatsApp/email/map |

## 4. Admin panel (`/admin`)

| Menu | What the client can do |
|---|---|
| Dashboard | counts, latest enquiries, quick actions |
| Enquiries | see every form submission, call / WhatsApp / email in one tap, set status (new → contacted → booked → closed), private notes |
| Events (Portfolio) | add / edit / delete events with cover + many photos, mark **Featured** (shows on home), Draft/Published |
| Event Types | add new kinds of events (name, tagline, description, what's included, image, order) |
| Gallery | bulk-upload many photos at once, tag by event type |
| Testimonials / Packages / Team | CRUD |
| Site Settings | brand name, hero text + image, phone, WhatsApp, email, address, map, social links, homepage numbers, change admin password |

Adding a new event type in admin instantly appears in the menu, home showcase, filters and contact form.

## 5. API summary

Public: `GET /api/categories`, `/events?category=&featured=&search=`, `/gallery`, `/testimonials`, `/packages`, `/team`, `/settings`, `POST /api/inquiries`
Admin (Bearer token): `POST/PUT/DELETE` on the same resources, `GET /api/stats`, `/api/inquiries`, `PUT /api/settings`, `/api/auth/*`
Images are uploaded with multipart fields `image` / `images` and stored in Cloudinary (`CLOUDINARY_FOLDER/…`); deleting an item also deletes its images from Cloudinary.

## 6. Deploy tips

- Backend: Render / Railway / VPS — set the same `.env` values; set `CLIENT_URL` to your live frontend domain.
- Frontend: Vercel / Netlify — set `VITE_API_URL` to your live API URL, and add an SPA rewrite so all routes serve `index.html`.
- Change the seeded admin password immediately (Admin → Site Settings).

## 7. Customising

- Colours & fonts: `@theme` block at the top of `src/index.css` (`--color-gold`, `--font-display` …).
- Brand name / tagline / contact: Admin → Site Settings (no code).
- About page story text, FAQ and “How it works” steps: `src/pages/About.jsx`, `src/components/home/Faq.jsx`, `src/components/home/Experience.jsx`.
