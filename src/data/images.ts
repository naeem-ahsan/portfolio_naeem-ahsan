import sharp from 'sharp';

export function variantName(src: string, width: number) {
  return src.split('/').pop()!.replace(/\.[^.]+$/, '') + '-' + width;
}

export function imageURL(src: string, width: number) {
  return '/media/' + variantName(src, width) + '.webp';
}

export async function projectImage(src?: string) {
  if (!src) return;
  if (!src.startsWith('/images/projects/')) return { src, preview: src };
  const { width, height } = await sharp('public' + src).metadata();
  const dimensions = (limit: number) => {
    const scaled = Math.min(width, limit);
    return { width: scaled, height: Math.round(height * scaled / width) };
  };
  return {
    src: imageURL(src, 1280),
    preview: imageURL(src, 640),
    thumbnail: dimensions(640),
    full: dimensions(1280),
  };
}
