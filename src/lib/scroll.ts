import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function createSmoothScroll(reducedMotion: boolean) {
  if (reducedMotion) return;

  const lenis = new Lenis({ anchors: true, autoRaf: false, syncTouch: false });
  const updateScrollTrigger = () => ScrollTrigger.update();
  const updateLenis = (time: number) => lenis.raf(time * 1000);

  lenis.on("scroll", updateScrollTrigger);
  gsap.ticker.add(updateLenis);

  return () => {
    gsap.ticker.remove(updateLenis);
    lenis.destroy();
  };
}
