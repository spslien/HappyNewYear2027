import { useState } from "react";
import { ChevronDown, Sparkles } from "lucide-react";
import type { LittleWish } from "../content/messages";
import { CornerOrnaments, FloralDivider } from "./BotanicalOrnaments";

export function WishCards({ wishes }: { wishes: LittleWish[] }) {
  const [openWishes, setOpenWishes] = useState<Set<string>>(() => new Set());
  const allOpen = openWishes.size === wishes.length;

  function toggleWish(id: string) {
    setOpenWishes((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll() {
    setOpenWishes(allOpen ? new Set() : new Set(wishes.map((wish) => wish.id)));
  }

  return (
    <section aria-labelledby="wishes-title" className="page-section page-section--night decorated-section" id="wishes">
      <CornerOrnaments tone="gold" />
      <div className="page-section__inner">
        <p className="section-eyebrow">For 2027</p>
        <h2 className="section-title" id="wishes-title">
          Twelve Little Wishes
        </h2>
        <FloralDivider tone="gold" />
        <div className="wish-toolbar">
          <p aria-live="polite" className="wish-progress">
            {openWishes.size === 0
              ? "Tap any wish to unfold it."
              : `${openWishes.size} of ${wishes.length} wishes opened`}
          </p>
          <button className="wish-toggle-all" onClick={toggleAll} type="button">
            {allOpen ? "Close all" : "Open all"}
          </button>
        </div>
        <div className="wish-grid">
          {wishes.map((wish, index) => {
            const isOpen = openWishes.has(wish.id);
            const messageId = `wish-message-${wish.id}`;
            return (
              <article className={`wish-card${isOpen ? " is-open" : ""}`} key={wish.id}>
                {isOpen && (
                  <span aria-hidden="true" className="wish-card__sparkles">
                    <Sparkles size={14} />
                  </span>
                )}
                <button
                  aria-controls={messageId}
                  aria-expanded={isOpen}
                  className="wish-card__button"
                  onClick={() => toggleWish(wish.id)}
                  type="button"
                >
                  <span className="wish-card__number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="wish-card__title">{wish.title}</span>
                  <ChevronDown aria-hidden="true" className="wish-card__icon" size={20} />
                </button>
                <p className="wish-card__message" hidden={!isOpen} id={messageId}>
                  {wish.message}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
