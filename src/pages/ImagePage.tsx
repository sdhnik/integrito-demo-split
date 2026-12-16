import Comparison from "../sections/Comparison";
import Convenience from "../sections/Convenience";
import Faq from "../sections/Faq";
import FinalCta from "../sections/FinalCta";
import Mission from "../sections/Mission";
import Pricing from "../sections/Pricing";
import Reviews from "../sections/Reviews";
import Safety from "../sections/Safety";
import TrustSection from "../sections/TrustSection";
import ImageApi from "../sections/image/ImageApi";
import ImageProblem from "../sections/image/ImageProblem";
import ImageResultsPreview from "../sections/image/ImageResultsPreview";
import ImageStage from "../sections/image/ImageStage";
import {
  IMAGE_AUDIENCES,
  IMAGE_FAQ,
  IMAGE_FEATURES,
  IMAGE_PLANS,
  IMAGE_REVIEWS,
  IMAGE_SAFETY,
  IMAGE_TRUST_POINTS,
  IMAGE_TRUST_STATS,
} from "../sections/image/imageContent";

/**
 * AI Image Detector landing — same section order as the approved text page:
 * Stage → Trust → Results preview → Convenience → Mission → dark band →
 * Integrations (API) → Safety → Pricing → Comparison → Reviews → FAQ → Final CTA.
 * (No Activity report: it is text-only.)
 */
function ImagePage() {
  return (
    <>
      <main className="app__main">
        <ImageStage />
        <TrustSection title="Why you can trust our AI image detector" points={IMAGE_TRUST_POINTS} stats={IMAGE_TRUST_STATS} />
        <ImageResultsPreview />
        <Convenience title="Why check with our AI Image Detector" features={IMAGE_FEATURES} />
        <Mission title="AI Image Detector is a new must-have" audiences={IMAGE_AUDIENCES} />
        <ImageProblem />
        <ImageApi />
        <Safety title="Privacy first" lede="Your submitted files are safe in accordance with our user data protection." items={IMAGE_SAFETY} />
        <Pricing plans={IMAGE_PLANS} />
        <Comparison />
        <Reviews reviews={IMAGE_REVIEWS} />
        <Faq title="Questions that actually matter" qa={IMAGE_FAQ} />
      </main>
      <FinalCta
        title="We provide evidence; you decide what to trust."
        lede="Try AI Image Detector to stay on the clear side of the internet."
        cta="Check an image"
        toDetector
      />
    </>
  );
}

export default ImagePage;
