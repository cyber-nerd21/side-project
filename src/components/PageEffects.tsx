"use client";

import { useEffect, useRef } from "react";
import styles from "./PageEffects.module.css";

export function ScrollProgress() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = track.current!;
    const root = document.documentElement;
    let frame = 0;
    let percentage = -1;

    function paint() {
      frame = 0;
      const distance = root.scrollHeight - root.clientHeight;
      const fraction = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
      rail.style.setProperty("--progress", String(fraction));
      const next = Math.round(fraction * 100);
      if (next !== percentage) {
        percentage = next;
        rail.setAttribute("aria-valuenow", String(next));
      }
    }

    function queue() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    // Expanding an expertise topic can change the page length without a scroll.
    const observer = new ResizeObserver(queue);
    observer.observe(document.body);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    paint();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={track} className={styles.track} role="progressbar" aria-label="Scroll progress" />;
}
