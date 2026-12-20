import slugify from 'slugify';

export const uniqueSlug = async (Model, text, excludeId) => {
  const base = slugify(String(text || 'item'), { lower: true, strict: true }) || 'item';
  let slug = base;
  let i = 1;
  // eslint-disable-next-line no-await-in-loop
  while (await Model.exists({ slug, ...(excludeId ? { _id: { $ne: excludeId } } : {}) })) {
    i += 1;
    slug = `${base}-${i}`;
  }
  return slug;
};
