import express from 'express';
import { protect } from '../middleware/auth.js';
import { uploadImages } from '../middleware/upload.js';
import { uploadBuffer, uploadMany, destroyImage, destroyMany } from '../utils/cloudinaryUpload.js';
import { uniqueSlug } from '../utils/slug.js';

const parseBody = (body, o) => {
  const out = { ...body };
  [...(o.jsonFields || []), 'removeImages'].forEach((k) => {
    if (typeof out[k] === 'string') {
      try {
        out[k] = JSON.parse(out[k]);
      } catch {
        out[k] = out[k].split(',').map((s) => s.trim()).filter(Boolean);
      }
    }
  });
  (o.boolFields || []).forEach((k) => {
    if (k in out) out[k] = out[k] === true || out[k] === 'true';
  });
  (o.numberFields || []).forEach((k) => {
    if (k in out) out[k] = out[k] === '' ? undefined : Number(out[k]);
  });
  (o.dateFields || []).forEach((k) => {
    if (k in out && !out[k]) out[k] = undefined;
  });
  return out;
};

/**
 * Builds a full REST router for a model.
 * Public:  GET /, GET /:idOrSlug
 * Admin :  GET /admin/all, GET /admin/:id, POST /, PUT /:id, DELETE /:id
 * Image handling: multipart fields `image` (single) and `images` (many) go to Cloudinary.
 */
export const crudRouter = (Model, opts = {}) => {
  const router = express.Router();
  const hasImages = !!Model.schema.path('images');
  // `image` is a nested object ({url, publicId}) on most models, so check image.url too
  const hasImage = !!(Model.schema.path('image') || Model.schema.path('image.url'));
  const populate = opts.populate;
  const sort = opts.sort || { createdAt: -1 };
  const folder = opts.folder || Model.modelName.toLowerCase();

  const runList = async (filter, req) => {
    let q = Model.find(filter).sort(sort);
    const limit = Number(req.query.limit);
    if (limit) q = q.limit(Math.min(limit, 200));
    if (populate) q = q.populate(populate);
    return q;
  };

  // ---------- public ----------
  router.get('/', async (req, res, next) => {
    try {
      const filter = { ...(opts.publicFilter || {}), ...(opts.filter ? await opts.filter(req) : {}) };
      res.json(await runList(filter, req));
    } catch (e) {
      next(e);
    }
  });

  // ---------- admin reads ----------
  router.get('/admin/all', protect, async (req, res, next) => {
    try {
      const filter = opts.filter ? await opts.filter(req) : {};
      res.json(await runList(filter, req));
    } catch (e) {
      next(e);
    }
  });

  router.get('/admin/:id', protect, async (req, res, next) => {
    try {
      let q = Model.findById(req.params.id);
      if (populate) q = q.populate(populate);
      const doc = await q;
      if (!doc) return res.status(404).json({ message: 'Not found' });
      res.json(doc);
    } catch (e) {
      next(e);
    }
  });

  // ---------- public single ----------
  router.get('/:idOrSlug', async (req, res, next) => {
    try {
      const { idOrSlug } = req.params;
      const base = { ...(opts.publicFilter || {}) };
      const isId = /^[0-9a-fA-F]{24}$/.test(idOrSlug);
      let q = Model.findOne(isId ? { ...base, _id: idOrSlug } : { ...base, slug: idOrSlug });
      if (populate) q = q.populate(populate);
      const doc = await q;
      if (!doc) return res.status(404).json({ message: 'Not found' });
      res.json(doc);
    } catch (e) {
      next(e);
    }
  });

  // ---------- create ----------
  router.post('/', protect, uploadImages, async (req, res, next) => {
    try {
      const data = parseBody(req.body, opts);
      delete data.removeImages;
      delete data.removeImage;
      if (opts.slugFrom) data.slug = await uniqueSlug(Model, data[opts.slugFrom]);
      const files = req.files || {};
      if (opts.requireImage && !files.image?.[0]) {
        return res.status(400).json({ message: 'Please select an image to upload' });
      }
      if (hasImage && files.image?.[0]) data.image = await uploadBuffer(files.image[0], folder);
      if (hasImages && files.images?.length) data.images = await uploadMany(files.images, folder);
      const doc = await Model.create(data);
      res.status(201).json(doc);
    } catch (e) {
      next(e);
    }
  });

  // ---------- update ----------
  router.put('/:id', protect, uploadImages, async (req, res, next) => {
    try {
      const doc = await Model.findById(req.params.id);
      if (!doc) return res.status(404).json({ message: 'Not found' });

      const data = parseBody(req.body, opts);
      const files = req.files || {};
      const removeIds = Array.isArray(data.removeImages) ? data.removeImages : [];
      const removeCover = data.removeImage === 'true' || data.removeImage === true;
      delete data.removeImages;
      delete data.removeImage;

      if (opts.slugFrom && data[opts.slugFrom] && data[opts.slugFrom] !== doc[opts.slugFrom]) {
        data.slug = await uniqueSlug(Model, data[opts.slugFrom], doc._id);
      }

      if (hasImage) {
        if (files.image?.[0]) {
          await destroyImage(doc.image?.publicId);
          data.image = await uploadBuffer(files.image[0], folder);
        } else if (removeCover) {
          await destroyImage(doc.image?.publicId);
          data.image = undefined;
          doc.image = undefined;
        }
      }

      if (hasImages) {
        const keep = (doc.images || [])
          .filter((i) => !removeIds.includes(i.publicId))
          .map((i) => ({ url: i.url, publicId: i.publicId }));
        if (removeIds.length) await destroyMany(removeIds);
        const added = files.images?.length ? await uploadMany(files.images, folder) : [];
        data.images = [...keep, ...added];
      }

      doc.set(data);
      await doc.save();
      res.json(doc);
    } catch (e) {
      next(e);
    }
  });

  // ---------- delete ----------
  router.delete('/:id', protect, async (req, res, next) => {
    try {
      const doc = await Model.findById(req.params.id);
      if (!doc) return res.status(404).json({ message: 'Not found' });
      if (opts.beforeDelete) {
        const problem = await opts.beforeDelete(doc);
        if (problem) return res.status(400).json({ message: problem });
      }
      if (hasImage) await destroyImage(doc.image?.publicId);
      if (hasImages) await destroyMany((doc.images || []).map((i) => i.publicId));
      await doc.deleteOne();
      res.json({ message: 'Deleted' });
    } catch (e) {
      next(e);
    }
  });

  return router;
};