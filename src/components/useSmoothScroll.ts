import { useEffect, useRef } from "react";
import type LocomotiveScroll from "locomotive-scroll";

export default function useSmoothScroll() {
  const scroll = useRef<LocomotiveScroll | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;

    async function syncMotion() {
      if (reduced.matches) {
        scroll.current?.destroy();
        scroll.current = null;
        return;
      }
      const { default: LocomotiveScroll } = await import("locomotive-scroll");
      if (disposed || reduced.matches || scroll.current) return;
      scroll.current = new LocomotiveScroll({
        lenisOptions: {
          lerp: 0.11,
          syncTouch: false,
          allowNestedScroll: true,
        },
      });
    }

    void syncMotion();
    reduced.addEventListener("change", syncMotion);
    return () => {
      disposed = true;
      reduced.removeEventListener("change", syncMotion);
      scroll.current?.destroy();
      scroll.current = null;
    };
  }, []);

  function followAnchor(event: React.MouseEvent<HTMLElement>) {
    if (!scroll.current || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link?.hash || link.target || link.hasAttribute("download")) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    scroll.current.scrollTo(target);
  }

  function scrollToReel() {
    const reel = document.getElementById("reel");
    if (!reel) return;
    if (scroll.current) scroll.current.scrollTo(reel);
    else reel.scrollIntoView();
  }

  return { followAnchor, scrollToReel };
}
