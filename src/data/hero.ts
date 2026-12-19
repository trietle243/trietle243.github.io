import type { ImageMetadata } from 'astro';
import tPose from '../assets/photos/t-pose.jpg';

export interface HeroPhoto {
  /** Grayscale photo, already converted by the owner (never via CSS filter). Cropped with object-fit. */
  src: ImageMetadata;
  /** Required, owner-written alt text. */
  alt: string;
  /** Frame aspect ratio. Default 4:5 portrait; 4:3 suits wide shots that a portrait crop would cut. */
  aspect?: '4/5' | '4/3';
  /** Optional EXIF-style mono caption, only if the owner supplies it. */
  caption?: string;
}

/*
 * Source: owner's photo T_pose_palsol.jpg, resized to 2400px and stripped of EXIF/GPS metadata.
 * TODO(owner): review the alt text below; it was drafted for you.
 */
export const heroPhoto: HeroPhoto | null = {
  src: tPose,
  alt: 'Triet in a T-pose, bent forward with arms spread wide, on a grassy hilltop above a valley under a cloudy sky.',
  aspect: '4/3',
};
