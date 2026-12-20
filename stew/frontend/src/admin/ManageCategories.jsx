import ResourceManager from './ResourceManager';

const fields = [
  { name: 'name', label: 'Event type name', type: 'text', required: true, placeholder: 'e.g. Weddings' },
  { name: 'tagline', label: 'Tagline', type: 'text', placeholder: 'e.g. Your love story, beautifully told' },
  { name: 'description', label: 'Description', type: 'textarea', rows: 4, hint: 'Explain what you do for this type of event.' },
  { name: 'features', label: 'What is included', type: 'list', placeholder: 'Full wedding planning\nMandap & stage design' },
  { name: 'order', label: 'Display order', type: 'number', default: 0, hint: 'Smaller number shows first.' },
  { name: 'active', label: 'Active (visible on website)', type: 'checkbox', default: true },
  { name: 'image', label: 'Cover image', type: 'image', hint: 'Shown on the home page and event-type page.' },
];

export default function ManageCategories() {
  return (
    <ResourceManager
      title="event type"
      plural="event types"
      endpoint="categories"
      fields={fields}
      getTitle={(c) => c.name}
      getMeta={(c) => c.tagline}
      getBadges={(c) => [!c.active && 'Hidden', `#${c.order}`]}
      subtitle="These are the kinds of events your company does (Wedding, Birthday, Corporate…). They appear in the menu, home page and filters."
    />
  );
}
