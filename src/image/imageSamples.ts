import artwork from "../assets/samples/artwork.jpg";
import phone from "../assets/samples/phone.jpg";
import rental from "../assets/samples/rental.jpg";

/**
 * Image detector placeholders. SAMPLE data only — not real detections.
 * Heatmap = soft blobs in % of the image box (x, y = centre, r = radius, k = strength 0…1).
 */
export type HeatBlob = { x: number; y: number; r: number; k: number };

export type ImageSample = {
  id: string;
  tab: string;
  file: string;
  src: string;
  alt: string;
  score: number;
  meta: string;
  blobs: HeatBlob[];
};

export const IMAGE_SAMPLES: ImageSample[] = [
  {
    id: "rental",
    tab: "Holiday rental",
    file: "sea-view-terrace.jpg",
    src: rental,
    alt: "Sample listing photo: a villa terrace with an infinity pool and a sea view at sunset",
    score: 93.4,
    meta: "2400 × 1600 · JPG · 3.8 MB",
    blobs: [
      { x: 23, y: 40, r: 16, k: 1 },
      { x: 90, y: 18, r: 14, k: 0.85 },
      { x: 30, y: 80, r: 22, k: 0.9 },
      { x: 76, y: 70, r: 12, k: 0.7 },
      { x: 84, y: 44, r: 9, k: 0.55 },
    ],
  },
  {
    id: "phone",
    tab: "Marketplace item",
    file: "used-phone-listing.png",
    src: phone,
    alt: "Sample marketplace photo: a used smartphone with a cable and a box on a wooden table",
    score: 61.8,
    meta: "1800 × 1200 · PNG · 2.1 MB",
    blobs: [
      { x: 54, y: 62, r: 15, k: 1 },
      { x: 62, y: 44, r: 8, k: 0.6 },
    ],
  },
  {
    id: "artwork",
    tab: "Artwork",
    file: "hills-gouache.webp",
    src: artwork,
    alt: "Sample artwork: a hand-painted landscape with hills and a tree",
    score: 6.2,
    meta: "3000 × 2000 · WebP · 4.6 MB",
    blobs: [{ x: 66, y: 38, r: 7, k: 0.35 }],
  },
];

/** Same 50% threshold as the text detector mock: exactly two verdicts. */
export const classifyImage = (score: number) =>
  score >= 50 ? "Potentially AI-generated" : "Likely human-made";

export const ACCEPTED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
  "image/avif",
  "image/gif",
  "image/bmp",
  "image/tiff",
];
export const ACCEPT_ATTR = ".jpg,.jpeg,.png,.webp,.heic,.heif,.avif,.gif,.bmp,.tif,.tiff," + ACCEPTED_TYPES.join(",");
export const FORMATS_LABEL = "JPG, PNG, WebP, HEIC, AVIF";
export const MAX_BYTES = 25 * 1024 * 1024;

export const formatBytes = (n: number) =>
  n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;

/** Deterministic mock result for a user's file (no live analysis). */
export function mockImageResult(file: File): { score: number; blobs: HeatBlob[] } {
  let h = 2166136261;
  const key = `${file.name}:${file.size}:${file.lastModified}`;
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619);
  const rnd = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
  const score = Math.round((4 + rnd() * 92) * 100) / 100;
  const count = score >= 50 ? 3 + Math.floor(rnd() * 3) : 1;
  const blobs = Array.from({ length: count }, () => ({
    x: 15 + rnd() * 70,
    y: 15 + rnd() * 70,
    r: score >= 50 ? 10 + rnd() * 16 : 6 + rnd() * 5,
    k: score >= 50 ? 0.55 + rnd() * 0.45 : 0.3,
  }));
  return { score, blobs };
}
