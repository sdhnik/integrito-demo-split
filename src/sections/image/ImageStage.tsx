import { useEffect, useState } from "react";
import HowItWorksStep from "../../components/HowItWorksStep";
import ImageComposer from "../../components/ImageComposer";
import SpiralBackground from "../../components/SpiralBackground";
import { DEMO_DESKTOP_MQ, type DemoStep } from "../../demo/demoExperience";
import { useDemoScrollSteps } from "../../demo/useDemoScrollSteps";
import BrandIntro from "../BrandIntro";
import Hero from "../Hero";
import "../HowItWorks.css";
import "../StorytellingStage.css";

/**
 * Image detector first screen — same split stage as the text page:
 * Hero + sticky image check window, then Brand intro and 3 steps that
 * play a sample check in the window on desktop.
 */
function useDesktop() {
  const [desktop, setDesktop] = useState(() => {
    try {
      return window.matchMedia(DEMO_DESKTOP_MQ).matches;
    } catch {
      return false;
    }
  });
  useEffect(() => {
    const mq = window.matchMedia(DEMO_DESKTOP_MQ);
    const sync = () => setDesktop(mq.matches);
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return desktop;
}

function ImageStage() {
  const desktop = useDesktop();
  const [step, setStep] = useState<DemoStep>(null);
  const { step1Ref, step2Ref, step3Ref } = useDemoScrollSteps({
    enabled: desktop,
    onStepChange: setStep,
  });

  return (
    <section className="storytelling-stage" aria-label="Storytelling stage">
      <div className="spiral-sticky-track" aria-hidden="true">
        <SpiralBackground />
      </div>
      <div className="content-container">
        <div className="split-grid">
          <div className="split-grid__scene">
            <div className="editorial-section editorial-section--first">
              <Hero
                title={
                  <>
                    AI Image Detector:
                    <br />
                    a reality check
                    <br />
                    you need
                  </>
                }
                lede="Check any image for authenticity. Trace AI in one click, get evidence, and stay safe from fraud. Try AI Image Detector now!"
              />
            </div>
            <div className="workspace-rail">
              <div className="workspace-rail__seat">
                <ImageComposer demoStep={desktop ? step : null} />
              </div>
            </div>
          </div>

          <div className="editorial-rail" aria-label="Editorial sections">
            <section className="editorial-section" aria-labelledby="brand-intro-heading">
              <BrandIntro />
            </section>
            <section ref={step1Ref} className="editorial-section" aria-labelledby="how-it-works-heading" data-demo-step="1">
              <div className="how-it-works">
                <header className="how-it-works__header">
                  <h2 id="how-it-works-heading" className="how-it-works__title">
                    Spot AI in 3 simple steps
                  </h2>
                </header>
                <HowItWorksStep
                  number="01"
                  heading="Upload your image"
                  headingId="how-it-works-step-1"
                  description="Drag and drop your file or choose it from your computer. Popular formats like JPG, PNG, WebP and HEIC are supported, up to 25 MB per image."
                />
              </div>
            </section>
            <section ref={step2Ref} className="editorial-section" aria-labelledby="how-it-works-step-2" data-demo-step="2">
              <div className="how-it-works">
                <HowItWorksStep
                  number="02"
                  heading="Let the detector analyze"
                  headingId="how-it-works-step-2"
                  description="Our tool scans the picture for AI patterns at the pixel level, beyond watermarks and metadata, and gives a verdict within seconds."
                />
              </div>
            </section>
            <section ref={step3Ref} className="editorial-section" aria-labelledby="how-it-works-step-3" data-demo-step="3">
              <div className="how-it-works">
                <HowItWorksStep
                  number="03"
                  heading="Get the result"
                  headingId="how-it-works-step-3"
                  description="See the probability of the picture being AI-generated and a heatmap that highlights areas with AI traces. We provide evidence; you choose whether to trust the image."
                />
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ImageStage;
