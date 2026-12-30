import BrandStrip from "../sections/BrandStrip";
import Comparison from "../sections/Comparison";
import Faq from "../sections/Faq";
import FinalCta from "../sections/FinalCta";
import Mission from "../sections/Mission";
import Pricing from "../sections/Pricing";
import Reviews from "../sections/Reviews";
import Safety from "../sections/Safety";
import TrustSection from "../sections/TrustSection";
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
} from "../sections/image/imageContent";

/**
 * AI Image Detector landing — same section order as the approved text page:
 * Stage → Trust + features → Results preview → Mission → dark band →
 * Safety → Pricing → Comparison → Reviews → FAQ → Final CTA.
 * (ImageApi is on hold until the API is offered; it goes between the dark band and Safety.)
 */
function ImagePage() {
  return (
    <>
      <main className="app__main">
        <ImageStage />
        <BrandStrip />
        <TrustSection
          title="Why you can trust our AI image detector"
          points={IMAGE_TRUST_POINTS}
          usage={<><b>1.2M+</b> files analyzed · <b>100K+</b> users trust us</>}
          featuresTitle="Why check with our AI Image Detector"
          features={IMAGE_FEATURES}
        />
        <ImageResultsPreview />
        <Mission title="AI Image Detector is a new must-have" audiences={IMAGE_AUDIENCES} />
        <ImageProblem />
        <Safety title="Privacy first" lede="Your submitted files are safe in accordance with our user data protection." items={IMAGE_SAFETY} />
        <Pricing plans={IMAGE_PLANS} />
        <Comparison kind="image" />
        <Reviews reviews={IMAGE_REVIEWS} />
        <Faq title="Questions that actually matter" qa={IMAGE_FAQ} />
      </main>
      <FinalCta
        title="We provide evidence; you decide what to trust."
        lede="Try AI Image Detector to stay on the clear side of the internet."
      />
    </>
  );
}

export default ImagePage;
