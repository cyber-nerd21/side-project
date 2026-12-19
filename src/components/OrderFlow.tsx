"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Play, X } from "lucide-react";
import type { portfolio } from "../data/portfolio";

type FlowProps = {
  illustration: React.ReactNode;
  steps: typeof portfolio.orderSteps;
};

export function OrderFlow({ illustration, steps }: FlowProps) {
  const [index, setIndex] = useState<number | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const origin = useRef<HTMLButtonElement | null>(null);

  function show(i: number, trigger: HTMLButtonElement) {
    origin.current = trigger;
    setIndex(i);
  }

  useLayoutEffect(() => {
    const detail = panel.current;
    if (index === null || !detail) return;
    if (!detail.contains(document.activeElement)) detail.focus({ preventScroll: true });
    const bounds = detail.getBoundingClientRect();
    if (bounds.top < 80 || bounds.bottom > innerHeight - 18) {
      detail.scrollIntoView({ block: "center" });
    }
  }, [index]);

  function close() {
    setIndex(null);
    origin.current?.focus({ preventScroll: true });
  }

  const step = index === null ? null : steps[index];

  return (
    <div className="example">
      <div className="example-caption">
        <button type="button" className="tour-trigger" aria-controls="order-example"
          aria-expanded={!!step} onClick={(e) => step ? close() : show(0, e.currentTarget)}>
          {step ? <X size={16} /> : <Play size={14} fill="currentColor" />}
          {step ? "Close example" : "Follow an order"}
        </button>
      </div>
      <div className="installation" role="group" aria-label="Explore an example ERP sales order"
        data-active={step?.id} onKeyDown={(e) => {
          if (e.key === "Escape" && step) close();
        }}>
        {illustration}
        {steps.map(({ id, title }, i) => (
          <button key={id} type="button" className={`module module-${id}`}
            aria-label={`Explore ${title}`} aria-controls="order-example" aria-expanded={index === i}
            onClick={(event) => index === i ? close() : show(i, event.currentTarget)}>
            <span>{title}</span>
          </button>
        ))}
        <div id="order-example" ref={panel} className="order-example" role="region"
          aria-label="Example order workflow" tabIndex={-1} hidden={!step}>
          {step && index !== null && (
            <>
              <button className="close-step" type="button" aria-label="Close workflow" onClick={close}>
                <X size={17} />
              </button>
              <div aria-live="polite" aria-atomic="true">
                <div key={step.id} className="step-copy">
                  <span>{step.title} · 0{index + 1} / 0{steps.length}</span>
                  <h2>{step.action}</h2>
                  <p>{step.detail}</p>
                </div>
              </div>
              <div className="step-controls flex items-center justify-between">
                <button type="button" aria-label="Previous step" disabled={!index} onClick={() => setIndex(index - 1)}>
                  <ArrowLeft size={17} />
                </button>
                <button type="button" onClick={() => index + 1 === steps.length ? close() : setIndex(index + 1)}>
                  {index + 1 === steps.length ? <>Done <Check size={15} /></> : <>Next <ArrowRight size={15} /></>}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
