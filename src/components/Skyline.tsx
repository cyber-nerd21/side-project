"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

// Optical centres of the five towers as percentages of each artwork's canvas.
const towers = [
  [57.8, 62.1, 45.2, 75.8],
  [64.7, 53.7, 54.4, 72.7],
  [72.1, 44.2, 64, 69.2],
  [79.9, 34.1, 74.1, 65.6],
  [88.3, 21.8, 84.9, 61.9],
];

export function Skyline({ topics }: { topics: string[] }) {
  return (
    <div className="skyline" role="group" aria-label="Explore Shreya’s areas of expertise">
      <picture>
        <source media="(max-aspect-ratio: 11/10)" srcSet="/images/mumbai-portrait.webp" />
        <Image
          src="/images/mumbai.webp" alt="" fill sizes="100vw"
          fetchPriority="high" loading="eager" unoptimized
        />
      </picture>
      <div className="sunlight" />
      <svg className="trajectory" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {[0, 2].map((offset) => (
          <polyline key={offset} vectorEffect="non-scaling-stroke" pathLength="1"
            points={towers.map((t) => t.slice(offset, offset + 2).join(",")).join(" ")} />
        ))}
      </svg>
      {towers.map(([x, y, portraitX, portraitY], index) => topics[index] && (
        <a key={topics[index]} className="tower" href="#expertise"
          style={{
            "--left": x + "%", "--top": y + "%",
            "--mobile-left": portraitX + "%", "--mobile-top": portraitY + "%",
            "--index": index,
          } as React.CSSProperties}
          aria-label={`View ${topics[index]}`}
          onClick={(event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            const section = document.getElementById(`topic-${index}`) as HTMLDetailsElement;
            section.open = true;
            section.querySelector("summary")?.focus({ preventScroll: true });
            // A section-level jump can leave the chosen topic below a short screen.
            if (window.matchMedia("(max-width: 960px), (pointer: coarse)").matches &&
                section.closest("section")!.offsetHeight > window.innerHeight) {
              event.preventDefault();
              window.history.pushState(null, "", "#expertise");
              section.scrollIntoView({ block: "center" });
            }
          }}>
          <span className="beacon" aria-hidden="true" />
          <span className="tower-caption">{topics[index]} <ArrowUpRight size={14} /></span>
        </a>
      ))}
    </div>
  );
}
