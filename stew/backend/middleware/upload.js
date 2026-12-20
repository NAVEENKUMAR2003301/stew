import multer from 'multer';

const storage = multer.memoryStorage();

const imageExt = /\.(jpe?g|jfif|png|webp|gif|avif|tiff?|bmp|heic|heif|svg)$/i;

// accept any image; the server converts everything to WebP afterwards
const fileFilter = (_req, file, cb) => {
  if (file.mimetype.startsWith('image/') || imageExt.test(file.originalname)) return cb(null, true);
  cb(new Error('Only image files are allowed'));
};

// accepts: image (1 file) + images (up to 20 files)
export const uploadImages = multer({
  storage,
  fileFilter,
  limits: { fileSize: 25 * 1024 * 1024, files: 21 },
}).fields([
  { name: 'image', maxCount: 1 },
  { name: 'images', maxCount: 20 },
]);
