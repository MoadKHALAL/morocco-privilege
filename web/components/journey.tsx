"use client";
import { LayoutGroup, MotionConfig, motion } from "motion/react";
import { useState } from "react";
import { euro, journey, packages } from "@/lib/site";

/** Pick a package and see which steps between the aircraft and the car it covers. */
export function Journey() {
  const [id, setId] = useState("premium");
  const pack = packages.find((p) => p.id === id)!;

  return (
    <MotionConfig reducedMotion="user" transition={{ type: "spring", bounce: 0, duration: 0.4 }}>
      <LayoutGroup>
        <div role="group" aria-label="Choose a package" className="inline-flex max-w-full flex-wrap gap-1 rounded-3xl bg-ink/8 p-1">
          {packages.map((p) => (
            <button key={p.id} type="button" aria-pressed={p.id === id} onPointerDown={() => setId(p.id)} onClick={() => setId(p.id)}
              className="relative min-h-11 rounded-full px-4 py-2 text-sm font-semibold">
              {p.id === id && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-ink" />}
              <span className={`relative ${p.id === id ? "text-paper" : ""}`}>{p.name}</span>
            </button>
          ))}
        </div>
      </LayoutGroup>

      <p className="mt-6 max-w-2xl text-lg" aria-live="polite">
        <strong className="num">{euro(pack.price)}</strong> per person before VAT. {pack.summary}
      </p>

      <ol className="mt-10 grid gap-y-1 lg:grid-cols-6">
        {journey.map((step) => {
          const on = pack.covers.includes(step.id);
          return (
            <li key={step.id} className="relative flex gap-4 pb-6 lg:block lg:pb-0 lg:pr-4">
              <div className="relative flex flex-col items-center lg:flex-row">
                <motion.span animate={{ scale: on ? 1 : 0.6 }} className={`size-5 shrink-0 rounded-full border-2 ${on ? "border-teal bg-teal" : "border-muted bg-transparent"}`} />
                <span className="absolute top-5 -bottom-6 w-0.5 bg-line lg:static lg:ml-2 lg:h-0.5 lg:w-full">
                  <motion.span className="block size-full origin-left bg-teal" initial={false} animate={{ opacity: on ? 1 : 0 }} />
                </span>
              </div>
              <div className={`lg:mt-4 ${on ? "" : "text-muted"}`}>
                <h3 className="text-base!">{step.label}</h3>
                <p className="mt-1 text-sm">{on ? step.note : "Not included in this package."}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </MotionConfig>
  );
}
