import ResourceManager from './ResourceManager';

const fields = [
  { name: 'name', label: 'Client name', type: 'text', required: true, placeholder: 'e.g. Priya & Arjun' },
  { name: 'eventType', label: 'Event type', type: 'text', placeholder: 'e.g. Wedding' },
  { name: 'rating', label: 'Rating (1–5)', type: 'number', default: 5, min: 1, max: 5 },
  { name: 'published', label: 'Published', type: 'checkbox', default: true },
  { name: 'message', label: 'Testimonial', type: 'textarea', required: true, rows: 5 },
  { name: 'image', label: 'Client photo (optional)', type: 'image' },
];

export default function ManageTestimonials() {
  return (
    <ResourceManager
      title="testimonial"
      plural="testimonials"
      endpoint="testimonials"
      fields={fields}
      getTitle={(t) => t.name}
      getMeta={(t) => `${t.eventType ? t.eventType + ' · ' : ''}“${t.message}”`}
      getBadges={(t) => [`${t.rating}★`, !t.published && 'Hidden']}
    />
  );
}
