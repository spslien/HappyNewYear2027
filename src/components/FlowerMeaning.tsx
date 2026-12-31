import type { FlowerMessage } from "../content/messages";
import { CornerOrnaments, FloralDivider } from "./BotanicalOrnaments";

interface FlowerMeaningProps {
  flowers: FlowerMessage[];
  selectedId: string | null;
  onSelectFlower: (id: string | null) => void;
}

export function FlowerMeaning({ flowers, selectedId, onSelectFlower }: FlowerMeaningProps) {
  return (
    <section aria-labelledby="flowers-title" className="page-section page-section--paper decorated-section" id="flowers">
      <CornerOrnaments tone="burgundy" />
      <div className="page-section__inner">
        <p className="section-eyebrow section-eyebrow--paper">Symbolism</p>
        <h2 className="section-title" id="flowers-title">
          Four Flowers, Four Wishes
        </h2>
        <FloralDivider tone="burgundy" />
        <p className="section-intro section-intro--paper">
          Choose a bloom to highlight it in the bouquet above.
        </p>
        <div className="flower-grid">
          {flowers.map((flower) => {
            const selected = selectedId === flower.id;
            return (
              <article
                className={`flower-card${selected ? " is-selected" : ""}`}
                data-flower={flower.id}
                data-reveal-item
                key={flower.id}
              >
                <button
                  aria-pressed={selected}
                  className="flower-card__button"
                  onClick={() => onSelectFlower(selected ? null : flower.id)}
                  type="button"
                >
                  <span className="flower-card__head">
                    <span aria-hidden="true" className="flower-card__swatch" />
                    <span className="flower-card__name">{flower.name}</span>
                  </span>
                  <span className="flower-card__meaning">{flower.meaning}</span>
                </button>
                <p>{flower.message}</p>
                {selected && (
                  <a className="flower-card__link" href="#bouquet">
                    View in bouquet
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
