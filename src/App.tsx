import { useEffect, useRef, useState } from "react";
import { AmbientBackdrop } from "./components/BackgroundEffects/AmbientBackdrop";
import { CornerOrnaments, FloralDivider } from "./components/BotanicalOrnaments";
import { EnvelopeOpening } from "./components/EnvelopeOpening";
import { HeroSection } from "./components/HeroSection";
import { LazyBouquetCanvas } from "./components/bouquet/LazyBouquetCanvas";
import { AppreciationSection } from "./components/AppreciationSection";
import { AudioControl } from "./components/AudioControl";
import { ClosingSection } from "./components/ClosingSection";
import { FlowerMeaning } from "./components/FlowerMeaning";
import { LoveLetter } from "./components/LoveLetter";
import { SiteNavigation } from "./components/SiteNavigation";
import { WishCards } from "./components/WishCards";
import { appreciation, closing, flowers, hero, letter, opening, wishes } from "./content/messages";
import { useExperienceMotion } from "./hooks/useExperienceMotion";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { createSmoothScroll } from "./lib/scroll";

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [openingKey, setOpeningKey] = useState(0);
  const [selectedFlower, setSelectedFlower] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();
  const mainRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => createSmoothScroll(reducedMotion), [reducedMotion]);
  useExperienceMotion(mainRef, reducedMotion);

  function handleOpen() {
    setIsOpened(true);
    heroRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }

  function handleReplay() {
    setIsOpened(false);
    setSelectedFlower(null);
    setOpeningKey((current) => current + 1);
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }

  const activeFlower = flowers.find((flower) => flower.id === selectedFlower);

  return (
    <main className="experience-main overflow-hidden bg-midnight text-cream" data-open={isOpened} ref={mainRef}>
      <AmbientBackdrop />
      <section aria-label="Opening surprise" className="page-section page-section--night opening-section" id="surprise">
        <EnvelopeOpening copy={opening} key={openingKey} onOpen={handleOpen} />
      </section>
      <div className="site-nav-wrap">
        <SiteNavigation onReplay={handleReplay} replayLabel={closing.replayLabel} />
      </div>
      <section aria-labelledby="new-year-title" className="page-section page-section--night decorated-section" id="new-year" ref={heroRef}>
        <CornerOrnaments tone="gold" />
        <HeroSection copy={hero} />
      </section>
      <section aria-labelledby="bouquet-title" className="page-section page-section--night decorated-section bouquet-section" id="bouquet">
        <CornerOrnaments tone="gold" />
        <div className="page-section__inner bouquet-stage" data-reveal>
          <div className="bouquet-stage__header">
            <p className="section-eyebrow">A Little Bloom</p>
            <h2 className="section-title" id="bouquet-title">
              {hero.bouquetTitle}
            </h2>
            <FloralDivider tone="gold" />
            <p className="bouquet-stage__caption">{hero.bouquetCaption}</p>
          </div>
          <div aria-label="Highlight a flower in the bouquet" className="bouquet-pills" role="group">
            {flowers.map((flower) => {
              const isSelected = selectedFlower === flower.id;
              return (
                <button
                  aria-pressed={isSelected}
                  className={`bouquet-pill${isSelected ? " is-selected" : ""}`}
                  data-flower={flower.id}
                  key={flower.id}
                  onClick={() => setSelectedFlower(isSelected ? null : flower.id)}
                  type="button"
                >
                  <span aria-hidden="true" className="bouquet-pill__dot" />
                  <span>{flower.name}</span>
                </button>
              );
            })}
          </div>
          <div className="bouquet-halo">
            <LazyBouquetCanvas selectedFlower={selectedFlower} />
          </div>
          {activeFlower && (
            <p aria-live="polite" className="bouquet-focus-note">
              <strong>{activeFlower.name}</strong> — <em>{activeFlower.meaning}</em>.{" "}
              <a href="#flowers">Read its wish below</a>
            </p>
          )}
        </div>
      </section>
      <FlowerMeaning
        flowers={flowers}
        onSelectFlower={setSelectedFlower}
        selectedId={selectedFlower}
      />
      <AppreciationSection copy={appreciation} />
      <LoveLetter copy={letter} />
      <WishCards wishes={wishes} />
      <ClosingSection copy={closing} onReplay={handleReplay} />
      {isOpened && <AudioControl />}
    </main>
  );
}
