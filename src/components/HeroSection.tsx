import { ArrowDown } from "lucide-react";
import type { hero } from "../content/messages";
import { FloralDivider } from "./BotanicalOrnaments";

interface HeroSectionProps {
  copy: typeof hero;
}

export function HeroSection({ copy }: HeroSectionProps) {
  const titleParts = copy.title.split("2027");
  const hasYear = titleParts.length === 2;

  return (
    <div className="hero-section">
      <div className="hero-copy" data-reveal>
        <p className="hero-badge">Midnight · January 1, 2027</p>
        <p className="hero-lead">{copy.lead}</p>
        <h1 className="hero-title" id="new-year-title">
          {hasYear ? (
            <>
              <span>{titleParts[0]}</span>
              <span className="hero-year">2027</span>
              <span>{titleParts[1]}</span>
            </>
          ) : (
            copy.title
          )}
        </h1>
        <FloralDivider tone="gold" />
        <p className="hero-salutation">{copy.salutation}</p>
        <blockquote className="hero-message">“{copy.message}”</blockquote>
        <p className="hero-signature">{copy.signature}</p>
        <a className="hero-cue" href="#bouquet">
          <span>See your bouquet</span>
          <ArrowDown aria-hidden="true" size={16} />
        </a>
      </div>
    </div>
  );
}
