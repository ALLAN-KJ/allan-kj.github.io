import gsap from "gsap";
import SplitType from "split-type";

/**
 * Shared character-by-character heading reveal with deterministic cleanup.
 */
export function createHeadingReveal(selector: string, start = "top 85%"): SplitType | null {
  const split = new SplitType(selector, { types: "chars" });
  if (split.chars) {
    gsap.fromTo(
      split.chars,
      { y: 60, opacity: 0, scale: 0.75 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        stagger: 0.04,
        ease: "back.out(1.8)",
        duration: 0.75,
        scrollTrigger: {
          trigger: selector,
          start,
          once: true,
        },
      }
    );
  }
  return split;
}
