import type { appreciation } from "../content/messages";
import { CornerOrnaments, FloralDivider } from "./BotanicalOrnaments";

export function AppreciationSection({ copy }: { copy: typeof appreciation }) {
  return (
    <section
      aria-labelledby="appreciation-title"
      className="page-section page-section--paper decorated-section appreciation-section"
      id="appreciation"
    >
      <CornerOrnaments tone="burgundy" />
      <article className="reading-column" data-reveal>
        <p className="section-eyebrow section-eyebrow--paper">A Quiet Note</p>
        <h2 className="section-title" id="appreciation-title">
          {copy.title}
        </h2>
        <FloralDivider tone="burgundy" />
        <div className="reading-copy">
          {copy.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </section>
  );
}
