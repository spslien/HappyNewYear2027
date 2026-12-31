import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { BouquetFallback } from "./BouquetFallback";

const InteractiveBouquet = lazy(() =>
  import("./BouquetCanvas").then(({ BouquetCanvas }) => ({ default: BouquetCanvas })),
);

function StaticBouquet({ selectedFlower }: { selectedFlower?: string | null }) {
  return (
    <figure className="bouquet-figure">
      <div className="bouquet-visual">
        <BouquetFallback selectedFlower={selectedFlower} />
      </div>
      <figcaption className="bouquet-caption">
        A still bouquet of rose, gerbera, tulip, and sunflower. Each bloom carries a little wish.
      </figcaption>
    </figure>
  );
}

export function LazyBouquetCanvas({ selectedFlower = null }: { selectedFlower?: string | null }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShouldLoad(true);
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin: "450px" },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bouquet-loader" ref={containerRef}>
      {shouldLoad ? (
        <Suspense fallback={<StaticBouquet selectedFlower={selectedFlower} />}>
          <InteractiveBouquet isVisible={isVisible} selectedFlower={selectedFlower} />
        </Suspense>
      ) : (
        <StaticBouquet selectedFlower={selectedFlower} />
      )}
    </div>
  );
}
