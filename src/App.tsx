import Header from "./components/Header";
import ActivityReport from "./sections/ActivityReport";
import Comparison from "./sections/Comparison";
import Convenience from "./sections/Convenience";
import FalsePositives from "./sections/FalsePositives";
import Faq from "./sections/Faq";
import FinalCta from "./sections/FinalCta";
import Integrations from "./sections/Integrations";
import Mission from "./sections/Mission";
import Pricing from "./sections/Pricing";
import ResultsPreview from "./sections/ResultsPreview";
import Reviews from "./sections/Reviews";
import Safety from "./sections/Safety";
import StorytellingStage from "./sections/StorytellingStage";
import TrustSection from "./sections/TrustSection";
import "./App.css";

/**
 * Landing order follows the copy doc:
 * Stage (Hero, Composer, Brand intro, How it works) → Trust →
 * Results preview → Convenience → Mission → False positives →
 * Integrations → Activity report → Safety → Pricing → Comparison → Reviews + Press → FAQ → Final CTA + footer.
 */
function App() {
  return (
    <div className="app">
      <Header />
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
    </div>
  );
}

export default App;
