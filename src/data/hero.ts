import type { ImageMetadata } from 'astro';

export interface HeroPhoto {
  /** Grayscale photo, already converted by the owner (never via CSS filter). 4:5 crop is applied with object-fit. */
  src: ImageMetadata;
  /** Required, owner-written alt text. */
  alt: string;
  /** AF point position on the subject, as percentages of the frame (0 to 100). */
  afX: number;
  afY: number;
  /** Optional EXIF-style mono caption, only if the owner supplies it. */
  caption?: string;
}

/*
 * TODO(owner): add a photo under src/assets/photos/ and wire it up, e.g.
 *
 *   import portrait from '../assets/photos/portrait.jpg';
 *   export const heroPhoto: HeroPhoto | null = {
 *     src: portrait, alt: '…', afX: 52, afY: 34,
 *   };
 *
 * While this is null the hero shows an empty frame with no AF point.
 */
export const heroPhoto: HeroPhoto | null = null;
