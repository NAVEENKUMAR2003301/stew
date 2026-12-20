import ResourceManager from './ResourceManager';

const fields = [
  { name: 'name', label: 'Package name', type: 'text', required: true, placeholder: 'e.g. Signature' },
  { name: 'price', label: 'Price text', type: 'text', placeholder: 'e.g. Starts at ₹2,00,000 or Custom' },
  { name: 'description', label: 'Short description', type: 'textarea', rows: 3 },
  { name: 'features', label: 'What is included', type: 'list' },
  { name: 'order', label: 'Display order', type: 'number', default: 0 },
  { name: 'popular', label: 'Mark as “Most chosen”', type: 'checkbox' },
];

export default function ManagePackages() {
  return (
    <ResourceManager
      title="package"
      plural="packages"
      endpoint="packages"
      fields={fields}
      getTitle={(p) => p.name}
      getMeta={(p) => p.price}
      getBadges={(p) => [p.popular && 'Most chosen', `#${p.order}`].filter(Boolean)}
    />
  );
}
