import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

export type MediaSource = ImageMetadata | string;

export const getMediaSrc = async (src?: MediaSource): Promise<string | undefined> => {
  if (!src) return undefined;
  if (typeof src === 'string') return src;
  const optimized = await getImage({ src });
  return optimized.src;
};
