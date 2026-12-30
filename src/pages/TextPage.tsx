import BrandStrip from "../sections/BrandStrip";
import Comparison from "../sections/Comparison";
import FalsePositives from "../sections/FalsePositives";
import Faq from "../sections/Faq";
import FinalCta from "../sections/FinalCta";
import Mission from "../sections/Mission";
import Pricing from "../sections/Pricing";
import ResultsPreview from "../sections/ResultsPreview";
import Reviews from "../sections/Reviews";
import Safety from "../sections/Safety";
import StorytellingStage from "../sections/StorytellingStage";
import TrustSection from "../sections/TrustSection";

/**
 * AI Text Detector landing: Stage (Hero, Composer, How it works) → Brand line → Trust + features →
 * Results preview → Mission → False positives →
 * Safety → Pricing → Comparison → Reviews → FAQ → Final CTA + footer.
 * Integrations + Activity report (sections/Integrations.tsx) is on hold until the integrations exist.
 */
function TextPage() {
  return (
    <>
      <main className="app__main">
        <StorytellingStage />
        <BrandStrip />
        <TrustSection />
        <ResultsPreview />
        <Mission />
        <FalsePositives />
        <Safety />
        <Pricing />
        <Comparison />
        <Reviews />
        <Faq />
      </main>
      <FinalCta />
    </>
  );
}

export default TextPage;
