import { RotateCcw } from "lucide-react";
import type { closing } from "../content/messages";
import { CornerOrnaments, FloralDivider } from "./BotanicalOrnaments";

interface ClosingSectionProps {
  copy: typeof closing;
  onReplay: () => void;
}

export function ClosingSection({ copy, onReplay }: ClosingSectionProps) {
  return (
    <section aria-labelledby="closing-title" className="page-section page-section--night decorated-section closing-section" id="closing">
      <CornerOrnaments tone="gold" />
      <div aria-hidden="true" className="closing-halo" />
      <div className="closing-content" data-reveal>
        <p className="section-eyebrow">Here's to Tomorrow</p>
        <h2 className="section-title" id="closing-title">
          {copy.title}
        </h2>
        <FloralDivider tone="gold" />
        <div className="reading-copy">
          {copy.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="closing-greeting">{copy.greeting}</p>
        <p className="closing-wish">{copy.wish}</p>
        <button className="button button--primary closing-replay" onClick={onReplay} type="button">
          <RotateCcw aria-hidden="true" size={18} />
          {copy.replayLabel}
        </button>
        <footer className="closing-footer">{copy.footer}</footer>
      </div>
    </section>
  );
}
