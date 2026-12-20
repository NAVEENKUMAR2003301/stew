import cloudinary from '../config/cloudinary.js';
import { toWebp } from './image.js';

const folder = () => process.env.CLOUDINARY_FOLDER || 'evora';

// Upload one multer memory file -> converted to WebP -> Cloudinary. Returns { url, publicId }
export const uploadBuffer = async (file, sub = 'misc') => {
  const webp = await toWebp(file.buffer);
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: `${folder()}/${sub}`, resource_type: 'image', format: 'webp' },
      (err, result) => {
        if (err) return reject(new Error(`Cloudinary: ${err.message || 'upload failed'}`));
        resolve({ url: result.secure_url, publicId: result.public_id });
      }
    );
    stream.end(webp);
  });
};

export const uploadMany = (files = [], sub) => Promise.all(files.map((f) => uploadBuffer(f, sub)));

export const destroyImage = async (publicId) => {
  if (!publicId) return;
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (e) {
    console.warn('Cloudinary destroy failed:', publicId, e.message);
  }
};

export const destroyMany = (ids = []) => Promise.all(ids.map(destroyImage));
