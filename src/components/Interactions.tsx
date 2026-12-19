"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Link2, Menu, X } from "lucide-react";
import { Mark } from "./Artwork";

const sections = ["Home", "About", "Expertise", "Journey"];

export function Header({ name }: { name: string }) {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("main > section"));
    function track() {
      const last = document.documentElement.scrollHeight - window.innerHeight - window.scrollY < 2;
      const current = targets.filter((el) => el.getBoundingClientRect().top <= innerHeight * 0.38).at(-1);
      setActive(last ? "contact" : current?.id || "home");
      header.current?.classList.toggle("raised", scrollY > 18);
    }

    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header ref={header} data-open={open}>
      <div className="wrap flex h-full items-center justify-between">
        <a className="brand" href="#home" aria-label={`${name} home`} onClick={() => setOpen(false)}>
          <Mark />
        </a>
        <button className="menu" aria-controls="nav" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}
          ref={toggle} onClick={() => setOpen(!open)}>
          {open ? <X size={23} /> : <Menu size={24} />}
        </button>
        <nav id="nav" aria-label="Main">
          {sections.map((label) => {
            const id = label.toLowerCase();
            return (
              <a href={`#${id}`} key={id} aria-current={active === id ? "location" : undefined}
                onClick={() => setOpen(false)}>{label}</a>
            );
          })}
        </nav>
        <a className="button outline-button" href="#contact" aria-current={active === "contact" ? "location" : undefined}
          onClick={() => setOpen(false)}>
          Let’s connect <ArrowUpRight size={17} strokeWidth={1.85} />
        </a>
      </div>
    </header>
  );
}

export function Clock({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-US", {
      timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true,
    });
    const update = () => setTime(clock.format(new Date()));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, [timeZone]);
  return <span className="time tabular-nums">{time}</span>;
}

export function CopyLink() {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (status !== "copied") return;
    const reset = window.setTimeout(() => setStatus("idle"), 2200);
    return () => clearTimeout(reset);
  }, [status]);

  async function copy() {
    const address = location.origin + location.pathname;
    try {
      await navigator.clipboard.writeText(address);
      setStatus("copied");
    } catch {
      setUrl(address);
      setStatus("manual");
    }
  }

  if (status === "manual") {
    return (
      <input aria-label="Profile link" className="manual-link" value={url} readOnly
        autoFocus onFocus={(event) => event.target.select()} onBlur={() => setStatus("idle")} />
    );
  }
  return (
    <button className="button outline-button copy" onClick={copy} aria-live="polite">
      {status === "copied" ? <>Link copied <Check size={17} /></> : <>Copy profile link <Link2 size={17} /></>}
    </button>
  );
}

export function Motion() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const art = document.querySelector<HTMLElement>(".skyline")!;
    const hero = document.querySelector<HTMLElement>(".hero")!;
    let dispose = () => {};

    function start() {
      dispose();
      if (reduced.matches) return;
      let frame = 0;
      let height = hero.offsetHeight;
      let visible = true;
      let x = 0, y = 0, goalX = 0, goalY = 0;

      function paint() {
        frame = 0;
        if (!visible) return;
        x += (goalX - x) * 0.1;
        y += (goalY - y) * 0.1;
        const travel = Math.min(1, Math.max(0, scrollY / height));
        art.style.setProperty("--x", x.toFixed(4));
        art.style.setProperty("--y", y.toFixed(4));
        art.style.setProperty("--scroll", travel.toFixed(4));
        if (Math.abs(goalX - x) + Math.abs(goalY - y) > 0.002) queue();
      }

      function queue() {
        if (!frame && visible) frame = requestAnimationFrame(paint);
      }

      function move(event: PointerEvent) {
        if (!visible) return;
        goalX = event.clientX * 2 / innerWidth - 1;
        goalY = event.clientY * 2 / innerHeight - 1;
        queue();
      }
      function center() {
        goalX = goalY = 0;
        queue();
      }
      function touch(event: PointerEvent) {
        if (event.pointerType === "touch") move(event);
      }
      function resize() {
        height = hero.offsetHeight;
        queue();
      }

      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        queue();
      });
      observer.observe(hero);
      const reveals = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("arrive");
            reveals.unobserve(entry.target);
          }
        }
      }, { rootMargin: "0px 0px -5%" });
      document.querySelectorAll(".reveal").forEach((el) => reveals.observe(el));

      queue();
      window.addEventListener("scroll", queue, { passive: true });
      window.addEventListener("resize", resize);
      hero.addEventListener("pointerdown", touch, { passive: true });
      hero.addEventListener("pointermove", move, { passive: true });
      hero.addEventListener("pointerleave", center);
      dispose = () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        reveals.disconnect();
        window.removeEventListener("scroll", queue);
        window.removeEventListener("resize", resize);
        hero.removeEventListener("pointerdown", touch);
        hero.removeEventListener("pointermove", move);
        hero.removeEventListener("pointerleave", center);
        art.removeAttribute("style");
      };
    }

    start();
    reduced.addEventListener("change", start);
    return () => {
      reduced.removeEventListener("change", start);
      dispose();
    };
  }, []);
  return null;
}