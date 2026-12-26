import type { ImageAttachment } from '../types/math';

const MAX_DIMENSION = 1280;
const JPEG_QUALITY = 0.82;

/**
 * Resizes and compresses a student-uploaded math photo to keep uploads fast and reliable.
 */
export async function prepareMathImage(file: File): Promise<ImageAttachment> {
  const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!validTypes.includes(file.type)) {
    throw new Error('INVALID_TYPE');
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('READ_ERROR'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('IMAGE_LOAD_ERROR'));
    el.src = dataUrl;
  });

  let { width, height } = img;
  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    if (width >= height) {
      height = Math.round((height * MAX_DIMENSION) / width);
      width = MAX_DIMENSION;
    } else {
      width = Math.round((width * MAX_DIMENSION) / height);
      height = MAX_DIMENSION;
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('CANVAS_ERROR');
  }
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  const outputUrl = canvas.toDataURL('image/jpeg', JPEG_QUALITY);
  const base64Data = outputUrl.split(',')[1] || '';

  return {
    mimeType: 'image/jpeg',
    data: base64Data,
    previewUrl: outputUrl,
    name: file.name,
  };
}
