import "./Faq.css";

/** "All about AI detectors: questions that actually matter" — exclusive accordion (one open at a time). */
const QA: [string, string][] = [
  ["Can I check “was this written by AI?”", "No tool can with 100% certainty tell you the text's origin. However, modern AI detectors are confident in catching machine text patterns, so they can flag questionable parts, and then you can make your judgment. It is important to consider AI checkers as a compass, not a final verdict, and combine human expertise with technology instead of blindly trusting the algorithms."],
  ["AI or human: how does an AI detector know?", "AI checkers are trained on AI-generated and human-written texts, so they recognize patterns characteristic of both types. Perplexity and burstiness are the most important of them, as robotic content tends to be more predictable in word choice and structure than a piece created by a human author. By analyzing text patterns, an AI checker can flag the parts that resemble machine content, and then it's up to a human to make the final judgment."],
  ["Are there free AI detectors?", "Some checkers provide free services with limited functionality. However, trusting completely free AI checkers might be tricky, as keeping up with constantly developing AI model families requires resources. Hence, completely free checkers often lack accuracy. Moreover, they may not guarantee data protection, which means you risk finding your content published online. Most paid services provide payment plans that suit various needs, and some let you start for free. The Integrito Free plan gives you 15 credits every month, enough for up to 3\u00a0750 words."],
  ["How many words can I check with an AI detector?", "AI checkers' accuracy depends on the text length, as the detector needs data to analyze, and one sentence might not be enough for a precise result. We recommend at least 200 words, and the tool demonstrates the best results with texts 200-550 words long. Without an account or on the Free plan, you can check up to 1\u00a0375 words at once, and up to 55\u00a0000 words on paid plans."],
  ["What is a GPT detector score?", "Usually, the score in an AI detection result reflects the probability of the text being AI-generated. As no tool is an oracle and can't guarantee with 100% certainty the content's origin, it analyzes the text patterns and shows to what extent they coincide with machine-generated text traits. The general score is often confusing, which is why in our detector we implement a sentence-by-sentence approach, highlighting the problematic parts. So, you'll see the whole picture and make an evidence-based decision instead of just believing the number."],
  ["Do AI detectors save the submitted text?", "It depends on the tool. Some claim to delete the text right after generating the report; others keep the submissions in their databases. In our system, you have full control over your submission history and can delete the texts at any time. Moreover, we guarantee data protection; your content will never be published elsewhere or used to train the AI model."],
  ["What languages can your AI detector check?", "Integrito AI detector can check texts in English and Spanish. More languages to come!"],
  ["Can Google detect AI-generated content?", "Google doesn't publish its own AI checker. However, its guidelines emphasize content authenticity and originality. This means AI-generated content might be considered to have poor added value and ranked lower, affecting its visibility. Running the text by an AI checker and editing to make it more insightful is a good starting point for both avoiding Google penalties and catering to your audience."],
  ["Can your checker see “undetectable AI content” and stealth AI tools?", "Hybrid and humanized content is the biggest challenge for AI checkers. While modern tools can still catch AI traces in mixed and modified content, the detection accuracy drops compared to purely AI or human input."],
];

function Faq({
  title = "All about AI detectors: questions that actually matter",
  qa = QA,
}: {
  title?: string;
  qa?: [string, string][];
}) {
  return (
    <section className="section faq" aria-labelledby="faq-title">
      <div className="section__container faq__grid">
        <h2 id="faq-title" className="section__title faq__title">
          {title}
        </h2>
        <div className="faq__list">
          {qa.map(([q, a], i) => (
            <details
              key={q}
              name="faq"
              className="faq__item"
              open={i === 0}
              onToggle={(e) => {
                /* Fallback for browsers without exclusive <details name>: close the others */
                const el = e.currentTarget;
                if (!el.open) return;
                el.parentElement
                  ?.querySelectorAll<HTMLDetailsElement>("details[open]")
                  .forEach((d) => d !== el && (d.open = false));
              }}
            >
              <summary className="faq__q">
                <span>{q}</span>
                <span className="faq__sign" aria-hidden="true" />
              </summary>
              <p className="faq__a editorial-lede">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Faq;
