import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** New page: start at the top. Link to a section, such as /#briefing: go to that section. */
export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    if (!hash || hash === "#main") return;
    let tries = 0;
    let frame = 0;
    const go = () => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) {
        // the page may still be loading
        if (tries++ < 120) frame = requestAnimationFrame(go);
        return;
      }
      target.scrollIntoView();
      const heading = target.querySelector<HTMLElement>("h1, h2");
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    };
    go();
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);

  return null;
}
