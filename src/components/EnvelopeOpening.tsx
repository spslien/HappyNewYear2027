import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import type { opening } from "../content/messages";
import { CornerOrnaments, FloralDivider } from "./BotanicalOrnaments";

interface EnvelopeOpeningProps {
  copy: typeof opening;
  onOpen: () => void;
}

export function EnvelopeOpening({ copy, onOpen }: EnvelopeOpeningProps) {
  const [isOpening, setIsOpening] = useState(false);
  const flapRef = useRef<HTMLDivElement>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    return () => {
      timelineRef.current?.kill();
    };
  }, []);

  function handleOpen() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onOpen();
      return;
    }

    const flap = flapRef.current;
    const ribbon = ribbonRef.current;
    const seal = sealRef.current;
    const letter = letterRef.current;
    if (!flap || !ribbon || !seal || !letter) {
      console.error("The envelope animation could not find its visual elements.");
      onOpen();
      return;
    }

    timelineRef.current?.kill();
    setIsOpening(true);
    timelineRef.current = gsap
      .timeline({ onComplete: onOpen })
      .to(flap, { duration: 0.65, ease: "power3.inOut", rotateX: 180 })
      .to([ribbon, seal], { autoAlpha: 0, duration: 0.35, ease: "power2.out" }, "<0.2")
      .to(
        letter,
        { autoAlpha: 1, duration: 0.5, ease: "power2.out", scaleY: 1, yPercent: -80 },
        "-=0.1",
      );
  }

  function handleSkip() {
    timelineRef.current?.kill();
    onOpen();
  }

  return (
    <div className="opening-scene">
      <div aria-hidden="true" className="opening-stars" />
      <div aria-hidden="true" className="opening-glow" />
      <CornerOrnaments tone="gold" />
      <div className="opening-content">
        <div aria-hidden="true" className="envelope">
          <div className="envelope__paper" />
          <div className="envelope__letter" ref={letterRef}>
            <span>{copy.recipient}</span>
            <span className="envelope__letter-rule" />
          </div>
          <div className="envelope__flap" ref={flapRef} />
          <div className="envelope__ribbon" ref={ribbonRef} />
          <div className="envelope__seal" ref={sealRef} />
        </div>
        <p className="opening-title">{copy.title}</p>
        <FloralDivider tone="gold" />
        <p className="opening-subtitle">{copy.subtitle}</p>
        <p className="opening-recipient">{copy.recipient}</p>
        <p className="opening-signature">{copy.signature}</p>
        <div className="opening-actions">
          <button className="button button--primary" disabled={isOpening} onClick={handleOpen} type="button">
            {copy.openLabel}
          </button>
          <button className="button button--quiet" onClick={handleSkip} type="button">
            {copy.skipLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
