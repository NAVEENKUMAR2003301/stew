import ResourceManager from './ResourceManager';
import { fmtDate } from '../lib/utils';

const fields = [
  { name: 'title', label: 'Event title', type: 'text', required: true, full: true, placeholder: 'e.g. Priya & Arjun — Royal Palace Wedding' },
  { name: 'category', label: 'Event type', type: 'select', required: true, optionsFrom: { endpoint: 'categories', label: 'name' } },
  { name: 'eventDate', label: 'Event date', type: 'date' },
  { name: 'location', label: 'Location', type: 'text', placeholder: 'City / venue' },
  { name: 'guests', label: 'Number of guests', type: 'number' },
  { name: 'duration', label: 'Duration', type: 'text', placeholder: 'e.g. 3 days' },
  { name: 'theme', label: 'Theme', type: 'text', placeholder: 'e.g. Royal Maroon & Gold' },
  { name: 'videoUrl', label: 'Video link (YouTube etc.)', type: 'text' },
  { name: 'summary', label: 'Short summary', type: 'textarea', rows: 2, hint: 'One or two lines shown at the top of the event page.' },
  { name: 'description', label: 'Full description', type: 'textarea', rows: 6, hint: 'Press Enter for a new paragraph.' },
  { name: 'highlights', label: 'Highlights', type: 'list', placeholder: 'Floating floral mandap\nLive Nadaswaram' },
  { name: 'featured', label: 'Show on home page (Featured)', type: 'checkbox' },
  { name: 'published', label: 'Published (visible on website)', type: 'checkbox', default: true },
  { name: 'image', label: 'Cover image', type: 'image', hint: 'Landscape photo works best. Max 8 MB.' },
  { name: 'images', label: 'Gallery photos', type: 'images', hint: 'Add as many photos as you like.' },
];

export default function ManageEvents() {
  return (
    <ResourceManager
      title="event"
      plural="events"
      endpoint="events"
      fields={fields}
      getTitle={(e) => e.title}
      getMeta={(e) => [e.category?.name, e.location, fmtDate(e.eventDate)].filter(Boolean).join(' · ')}
      getBadges={(e) => [e.featured && 'Featured', !e.published && 'Draft', e.images?.length ? `${e.images.length} photos` : null].filter(Boolean)}
    />
  );
}
