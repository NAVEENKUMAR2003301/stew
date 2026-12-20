import sharp from 'sharp';

// Any uploaded image -> WebP (auto-rotated, max 2400px, animated GIFs stay animated)
export const toWebp = async (buffer) => {
  try {
    return await sharp(buffer, { animated: true, failOn: 'none' })
      .rotate()
      .resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
  } catch {
    throw new Error('This image format is not supported. Please use JPG, PNG, WEBP, GIF, AVIF or TIFF.');
  }
};