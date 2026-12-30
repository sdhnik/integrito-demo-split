import idImg from "../../assets/samples/id.jpg";
import invoiceImg from "../../assets/samples/invoice.jpg";
import postImg from "../../assets/samples/post.jpg";
import profileImg from "../../assets/samples/profile.jpg";
import { ORIGINAL_COPY } from "../../copy";
import HeatmapImage from "../../components/HeatmapImage";
import { IMAGE_SAMPLES, type HeatBlob } from "../../image/imageSamples";
import type { ConvenienceFeature } from "../Convenience";
import type { Audience } from "../Mission";
import type { TrustPoint } from "../TrustSection";

/**
 * Copy for the AI Image Detector page, taken from the image landing doc and fitted
 * into the approved text-detector sections. Lines marked "invented" are not in the doc.
 */
const [rental, phone, artwork] = IMAGE_SAMPLES;

const TRUST_SHORT: TrustPoint[] = [
  {
    value: "96%",
    title: "accuracy",
    body: "AI patterns are caught at the pixel level, including signs not visible to the naked eye.",
  },
  {
    // drop crossed out
    icon: <><path d="M12 3.5s6 6.2 6 10.5a6 6 0 0 1-12 0c0-4.3 6-10.5 6-10.5z" /><path d="M4 20L20 4" /></>,
    title: "No watermarks or metadata needed",
    body: "The result holds even when AI watermarks were removed or never added.",
  },
  {
    // picture with a marked spot
    icon: <><rect x="3" y="4.5" width="18" height="15" rx="2" /><circle cx="14.5" cy="11" r="3.2" /><circle cx="14.5" cy="11" r="0.6" /><path d="M3 16l4.5-4.5 3 3" /></>,
    title: "Heatmap with every result",
    body: "Instead of a bare number, you see which areas raised the flag. You choose whether to trust the image.",
  },
];

/** Wording before the design review, see copy.ts */
const TRUST_ORIGINAL: TrustPoint[] = [
  {
    value: "96%",
    title: "accuracy",
    body: "The confidence you need to make decisions. AI Image Detector catches AI patterns at the pixel level, beyond watermarking and obvious AI traits, and spots signs not visible to the naked eye.",
  },
  {
    icon: <><rect x="3" y="4.5" width="18" height="15" rx="2" /><circle cx="14.5" cy="11" r="3.2" /><circle cx="14.5" cy="11" r="0.6" /><path d="M3 16l4.5-4.5 3 3" /></>,
    title: "Evident result",
    body: "Heatmap analysis highlights AI manipulations right on the picture. Instead of a bare number, you see which areas raised the flag. We provide evidence; you choose whether to trust the image.",
  },
  {
    icon: <><path d="M12 3.5s6 6.2 6 10.5a6 6 0 0 1-12 0c0-4.3 6-10.5 6-10.5z" /><path d="M4 20L20 4" /></>,
    title: "No watermarks or metadata needed",
    body: "AI Image Checker goes beyond watermarks and metadata, analyzing the picture on the pixel level and providing an accurate result even when AI watermarks were removed or never added.",
  },
];

export const IMAGE_TRUST_POINTS = ORIGINAL_COPY ? TRUST_ORIGINAL : TRUST_SHORT;

/* ——— Convenience visuals ——— */

function VisualFast() {
  const steps = [
    ["Upload", "listing-photo.jpg", "0.4 s"],
    ["Pixel-level scan", "AI patterns", "2.1 s"],
    ["Report ready", "Score + heatmap", "3.0 s"],
  ];
  return (
    <ul className="conv-vis conv-vis--models">
      {steps.map(([title, sub, t]) => (
        <li key={title}>
          <span className="conv-vis__dot" aria-hidden="true" />
          <span className="conv-vis__model">{title}</span>
          <span className="conv-vis__vendor">{sub} · {t}</span>
          <span className="conv-vis__check" aria-label="Done">✓</span>
        </li>
      ))}
    </ul>
  );
}

function VisualEdits() {
  return (
    <div className="conv-vis">
      <div className="conv-vis__head">
        <span>{phone.file}</span>
        <span className="conv-vis__chip">Edited area found</span>
      </div>
      <HeatmapImage className="image-vis__img" src={phone.src} alt="" blobs={phone.blobs.slice(0, 1)} />
      <p className="image-vis__legend">
        <span className="heat-swatch" aria-hidden="true" />
        The phone was retouched; the table and the box are untouched
      </p>
    </div>
  );
}

const IMAGE_MODELS = [
  ["Midjourney", "Midjourney"],
  ["GPT Image", "OpenAI"],
  ["Gemini & Imagen", "Google"],
  ["FLUX", "Black Forest Labs"],
  ["Stable Diffusion", "Stability AI"],
];

function VisualModels() {
  return (
    <ul className="conv-vis conv-vis--models">
      {IMAGE_MODELS.map(([model, vendor]) => (
        <li key={model}>
          <span className="conv-vis__dot" aria-hidden="true" />
          <span className="conv-vis__model">{model}</span>
          <span className="conv-vis__vendor">{vendor}</span>
          <span className="conv-vis__check" aria-label="Detected">✓</span>
        </li>
      ))}
    </ul>
  );
}

export const IMAGE_FEATURES: ConvenienceFeature[] = [
  {
    title: "Fast & simple",
    body: "Clear steps for image check & results within seconds. Drop a picture, get a score and a heatmap, and download the report as a PDF.",
    visual: <VisualFast />,
  },
  {
    title: "Photoshop edits detection",
    body: "Spot image manipulations beyond AI tools. A real photo with a retouched detail is flagged where the edit is, so you know if the image was altered and see the edited parts.",
    visual: <VisualEdits />,
  },
  {
    title: "All top AI models detected",
    body: "Trained on pictures from the most popular generators, the detector recognizes images made with Midjourney, ChatGPT, Gemini, FLUX, Stable Diffusion and other top AI models.",
    visual: <VisualModels />,
  },
];

/* ——— Audiences ——— */

function AudienceVisual({ label, src, blobs, ai }: { label: string; src: string; blobs: HeatBlob[]; ai: boolean }) {
  return (
    <div className="mission__doc card image-vis" aria-hidden="true">
      <div className="mission__doc-head">
        <span>{label}</span>
        <span className="mission__doc-flag">{ai ? "AI traces found" : "No AI traces"}</span>
      </div>
      <HeatmapImage className="image-vis__img" src={src} alt="" blobs={ai ? blobs : []} />
    </div>
  );
}

const aud = (id: string, tab: string, body: string, label: string, src: string, blobs: HeatBlob[], ai = true): Audience => ({
  id,
  tab,
  body,
  doc: label,
  lines: [],
  visual: <AudienceVisual label={label} src={src} blobs={blobs} ai={ai} />,
});

export const IMAGE_AUDIENCES: Audience[] = [
  aud("journalists", "Journalists", "Stop fake news from spreading, know what content you can trust, and guard professional reputation.", "News illustration", postImg, [{ x: 20, y: 38, r: 18, k: 1 }, { x: 62, y: 62, r: 12, k: 0.6 }]),
  aud("finance", "Finance & legal teams", "Prevent financial losses and fraud attempts by verifying screenshots and documents.", "Invoice photo", invoiceImg, [{ x: 51, y: 70, r: 14, k: 1 }]),
  aud("educators", "Educators", "Help your students develop critical thinking, teach them AI literacy, and demonstrate ethical AI use.", "Art class assignment", artwork.src, artwork.blobs, false),
  aud("moderators", "Platform moderators", "Check users and visual content for authenticity to maintain platform integrity and prevent scamming and spreading misinformation.", "Profile picture", profileImg, [{ x: 53, y: 33, r: 15, k: 1 }, { x: 52, y: 88, r: 18, k: 0.5 }]),
  aud("ecommerce", "E-commerce", "Verify pictures to ensure the marketplace remains trustworthy, honest, and transparent.", "Product photo", phone.src, phone.blobs),
  aud("kyc", "KYC verification", "Scan IDs, verification documents, and selfies to reduce identification fraud risks and protect your customers.", "ID scan", idImg, [{ x: 29, y: 52, r: 12, k: 1 }, { x: 82, y: 69, r: 6, k: 0.6 }]),
  aud("creative", "Creative domain", "Promote responsible AI implementation and protect authorship and honesty in art and design fields.", "Stock image", rental.src, rental.blobs),
  aud("everyone", "Anyone online", "Know if what you see is real or AI-manipulated before deciding whether to trust it.", "Social media post", postImg, [{ x: 22, y: 40, r: 16, k: 0.9 }]),
];

/* ——— Safety ——— */

export const IMAGE_SAFETY = [
  ["You can delete your images at any time.", "You have access to your checks history and can delete any picture submitted for scanning."],
  ["Your images stay confidential.", "We don't use submitted files for advertising and marketing purposes."],
  ["We never publish submitted images online.", "The pictures you check are never posted or shared, so you don't have to worry about finding them online."],
  ["We don't use your images to train AI.", "We train and test the detector on our own collections of real photos and AI-generated images, never on customers' files."],
  ["We protect our customers' data.", "Your submitted files are safe in accordance with our user data protection. We follow European data protection rules."],
] as const;

/* ——— Reviews (SAMPLE) ——— */

export const IMAGE_REVIEWS = [
  { name: "Reviewer name", role: "Photo editor, news desk", quote: "The heatmap shows us where to look. We still make the call, but we make it in minutes now." },
  { name: "Reviewer name", role: "Marketplace moderator", quote: "Listings with too-perfect product photos used to slip through. Now we check them before they go live." },
  { name: "Reviewer name", role: "Compliance analyst", quote: "We run ID scans through it as an extra step. It caught a doctored document on the first week." },
  { name: "Reviewer name", role: "Illustrator", quote: "I send clients the PDF to show my work is hand-made. It settles the question quickly." },
  { name: "Reviewer name", role: "Traveller", quote: "I check rental photos before I book. One sea view turned out not to exist at all." },
];

/* ——— FAQ ——— */

export const IMAGE_FAQ: [string, string][] = [
  ["What is AI Image Detector?", "AI Image Detector helps to catch AI traces and AI manipulation in photos and images. The tool catches AI patterns at the pixel level beyond watermarking and obvious AI traits and spots AI signs not visible to the naked eye."],
  ["Is AI Image Detector free to use?", "Some AI Image Detectors are free to use. The Integrito Free plan gives you 15 credits every month, enough for 5 images. Paid plans add more credits."],
  ["Does AI Image Detector work without watermarks or metadata?", "AI Image Checker goes beyond watermarks and metadata, analyzing the picture on pixel level and providing an accurate result even without AI watermarks."],
  ["What image formats can I check for AI?", "AI Image Detector supports the most common image formats: JPG, PNG and WebP, up to 10 MB per image."],
  ["Can AI Image Detector check real photos?", "Sure! You can use Integrito AI Image Detector for profile pictures, images on dating apps, photographs from news, or any other materials."],
];
