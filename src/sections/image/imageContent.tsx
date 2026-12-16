import idImg from "../../assets/samples/id.jpg";
import invoiceImg from "../../assets/samples/invoice.jpg";
import postImg from "../../assets/samples/post.jpg";
import profileImg from "../../assets/samples/profile.jpg";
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

export const IMAGE_TRUST_STATS = [
  ["96%", "accuracy"],
  ["1.2m+", "files analyzed"],
  ["100k+", "users trust us"],
] as const;

export const IMAGE_TRUST_POINTS: TrustPoint[] = [
  {
    n: "01",
    title: "96% accuracy",
    body: "The confidence you need to make decisions. AI Image Detector catches AI patterns at the pixel level, beyond watermarking and obvious AI traits, and spots signs not visible to the naked eye.",
  },
  {
    n: "02",
    title: "Evident result",
    body: "Heatmap analysis highlights AI manipulations right on the picture. Instead of a bare number, you see which areas raised the flag. We provide evidence; you choose whether to trust the image.",
  },
  {
    n: "03",
    title: "No watermarks or metadata needed",
    body: "AI Image Checker goes beyond watermarks and metadata, analyzing the picture on the pixel level and providing an accurate result even when AI watermarks were removed or never added.",
  },
];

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
      <HeatmapImage className="image-vis__img" src={src} alt="" blobs={blobs} />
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

/* ——— Pricing (SAMPLE) ——— */

export const IMAGE_PLANS = [
  { name: "Free", monthly: 0, yearly: 0, blurb: "Try the detector on a few images.", features: ["5 image checks per month", "Up to 25 MB per image", "Score and heatmap", "JPG, PNG, WebP, HEIC, AVIF"], cta: "Start for free" },
  { name: "Pro", monthly: 14, yearly: 10, blurb: "For journalists, sellers and creators.", features: ["Unlimited image checks", "Photoshop edits detection", "PDF reports", "Check history", "AI text detector included"], cta: "Start free trial", featured: true },
  { name: "Team", monthly: 39, yearly: 29, blurb: "For newsrooms, marketplaces and KYC teams.", features: ["Everything in Pro", "5 seats included", "Bulk checks", "Priority support", "API access"], cta: "Contact sales" },
];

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
  ["Is AI Image Detector free to use?", "Some AI Image Detectors are free to use. Integrito AI Image Checker provides a free trial and flexible pricing options."],
  ["Does AI Image Detector work without watermarks or metadata?", "AI Image Checker goes beyond watermarks and metadata, analyzing the picture on pixel level and providing an accurate result even without AI watermarks."],
  ["What image formats can I check for AI?", "AI Image Detector supports most popular image formats: JPG, PNG, WebP, HEIC and AVIF, up to 25 MB per image."],
  ["Do you have API access for AI Image Detector?", "Yes, absolutely. You can implement Integrito AI Image Check into any workflow."],
  ["Can AI Image Detector check real photos?", "Sure! You can use Integrito AI Image Detector for profile pictures, images on dating apps, photographs from news, or any other materials."],
];
