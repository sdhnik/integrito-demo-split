import ActivityReport from "../sections/ActivityReport";
import Comparison from "../sections/Comparison";
import Convenience from "../sections/Convenience";
import FalsePositives from "../sections/FalsePositives";
import Faq from "../sections/Faq";
import FinalCta from "../sections/FinalCta";
import Integrations from "../sections/Integrations";
import Mission from "../sections/Mission";
import Pricing from "../sections/Pricing";
import ResultsPreview from "../sections/ResultsPreview";
import Reviews from "../sections/Reviews";
import Safety from "../sections/Safety";
import StorytellingStage from "../sections/StorytellingStage";
import TrustSection from "../sections/TrustSection";

/**
 * AI Text Detector landing. Order follows the copy doc:
 * Stage (Hero, Composer, Brand intro, How it works) → Trust →
 * Results preview → Convenience → Mission → False positives →
 * Integrations → Activity report → Safety → Pricing → Comparison → Reviews → FAQ → Final CTA + footer.
 */
function TextPage() {
  return (
    <>
      <main className="app__main">
        <StorytellingStage />
        <TrustSection />
        <ResultsPreview />
        <Convenience />
        <Mission />
        <FalsePositives />
        <Integrations />
        <ActivityReport />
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
