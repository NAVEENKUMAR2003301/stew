import ResourceManager from './ResourceManager';

const fields = [
  { name: 'name', label: 'Name', type: 'text', required: true },
  { name: 'role', label: 'Role', type: 'text', placeholder: 'e.g. Head of Weddings' },
  { name: 'order', label: 'Display order', type: 'number', default: 0 },
  { name: 'bio', label: 'Short bio', type: 'textarea', rows: 3 },
  { name: 'image', label: 'Photo', type: 'image', hint: 'Portrait (vertical) photo looks best on the About page.' },
];

export default function ManageTeam() {
  return (
    <ResourceManager
      title="team member"
      plural="team members"
      endpoint="team"
      fields={fields}
      getTitle={(t) => t.name}
      getMeta={(t) => t.role}
      subtitle="Shown on the About page."
    />
  );
}
