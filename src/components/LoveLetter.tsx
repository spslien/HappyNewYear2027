import type { letter } from "../content/messages";
import { CornerOrnaments, FloralDivider } from "./BotanicalOrnaments";

export function LoveLetter({ copy }: { copy: typeof letter }) {
  return (
    <section aria-labelledby="letter-title" className="page-section page-section--paper decorated-section letter-section" id="letter">
      <CornerOrnaments tone="burgundy" />
      <article className="love-letter" data-reveal>
        <div aria-hidden="true" className="love-letter__seal">
          L
        </div>
        <p className="love-letter__eyebrow">New Year 2027</p>
        <h2 className="section-title" id="letter-title">
          {copy.title}
        </h2>
        <FloralDivider tone="burgundy" />
        <p className="love-letter__greeting">{copy.greeting}</p>
        <div className="reading-copy">
          {copy.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div aria-hidden="true" className="love-letter__divider">
          <span />
          <span className="love-letter__divider-dot" />
          <span />
        </div>
        <p className="love-letter__closing">{copy.closing}</p>
        <p className="love-letter__signature">{copy.signature}</p>
        <p className="love-letter__postscript">{copy.postscript}</p>
      </article>
    </section>
  );
}
