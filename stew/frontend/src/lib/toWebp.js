// Converts a picked image to WebP in the browser BEFORE upload (smaller + faster).
// Falls back to the original file if the browser cannot decode it; the server converts it anyway.
export async function prepareImage(file, max = 2400, quality = 0.85) {
  try {
    if (!file || !file.type?.startsWith('image/')) return file;
    if (['image/webp', 'image/gif', 'image/svg+xml'].includes(file.type)) return file;

    const bmp = await createImageBitmap(file); // applies EXIF rotation
    const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const w = Math.max(1, Math.round(bmp.width * scale));
    const h = Math.max(1, Math.round(bmp.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    canvas.getContext('2d').drawImage(bmp, 0, 0, w, h);
    bmp.close?.();

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', quality));
    if (!blob) return file;
    return new File([blob], `${file.name.replace(/\.[^.]+$/, '') || 'image'}.webp`, { type: 'image/webp' });
  } catch {
    return file;
  }
}
