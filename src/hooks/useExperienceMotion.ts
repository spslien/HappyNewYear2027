import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useExperienceMotion(rootRef: RefObject<HTMLElement | null>, reducedMotion: boolean) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]", root).forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, filter: "blur(3px)", y: 20 },
          {
            autoAlpha: 1,
            duration: 0.7,
            ease: "power3.out",
            filter: "blur(0px)",
            immediateRender: false,
            scrollTrigger: { trigger: element, start: "top 82%", once: true },
            y: 0,
          },
        );
      });

      const flowersSection = root.querySelector("#flowers");
      const flowerCards = gsap.utils.toArray<HTMLElement>("[data-reveal-item]", root);
      if (flowersSection && flowerCards.length > 0) {
        gsap.fromTo(
          flowerCards,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            duration: 0.55,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: { trigger: flowersSection, start: "top 80%", once: true },
            stagger: 0.1,
            y: 0,
          },
        );
      }
    }, root);

    return () => context.revert();
  }, [reducedMotion, rootRef]);
}
