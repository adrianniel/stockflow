"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export type WorkflowStep = {
  number: string;
  title: string;
  description: string;
  detail: string[];
};

/**
 * The shop workflow as a numbered sequence. On large screens every step is
 * listed on the left and the chosen one is explained on the right; on small
 * screens it collapses to one step at a time with a progress bar.
 */
export function WorkflowStepper({ steps }: { steps: WorkflowStep[] }) {
  const [activeStep, setActiveStep] = useState(0);
  const reduceMotion = useReducedMotion();
  const current = steps[activeStep];
  const isFirst = activeStep === 0;
  const isLast = activeStep === steps.length - 1;

  return (
    <div className="grid overflow-hidden rounded-xl border border-[#d5dbe3] bg-white lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
      <ol className="hidden border-r border-[#d5dbe3] bg-[#f7f9fb] py-2 lg:block" aria-label="Workflow steps">
        {steps.map((step, index) => {
          const isCurrent = index === activeStep;
          return (
            <li key={step.number}>
              <button
                type="button"
                onClick={() => setActiveStep(index)}
                aria-current={isCurrent ? "step" : undefined}
                className={`group relative flex w-full items-baseline gap-4 px-6 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600 ${
                  isCurrent ? "bg-white text-[#07152e]" : "text-slate-500 hover:bg-white/70 hover:text-[#07152e]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-2 left-0 w-[3px] rounded-r-full ${isCurrent ? "bg-blue-600" : "bg-transparent"}`}
                />
                <span className={`w-6 shrink-0 text-sm tabular-nums ${isCurrent ? "font-semibold text-blue-700" : "text-slate-400"}`}>
                  {step.number}
                </span>
                <span className={`text-[0.95rem] leading-6 ${isCurrent ? "font-semibold" : "font-medium"}`}>
                  {step.title}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="flex min-w-0 flex-col">
        <div className="px-5 pt-5 lg:hidden">
          <p className="text-sm font-medium text-slate-500">
            Step {activeStep + 1} of {steps.length}
          </p>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#e4e9ef]" aria-hidden="true">
            <div
              className="h-full rounded-full bg-blue-600 transition-[width] duration-300"
              style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="relative flex-1 px-5 py-7 sm:px-8 sm:py-9 lg:px-12 lg:py-12">
          <AnimatePresence initial={false} mode="wait">
            <motion.article
              key={current.number}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              aria-live="polite"
            >
              <p className="font-display text-[3.5rem] font-semibold leading-none tracking-[-0.04em] text-[#d5dbe3] tabular-nums sm:text-[4.5rem]">
                {current.number}
              </p>
              <h3 className="font-display mt-4 text-2xl font-semibold leading-tight tracking-[-0.01em] text-[#07152e] sm:text-[1.85rem]">
                {current.title}
              </h3>
              <p className="mt-4 max-w-[60ch] text-[0.95rem] leading-7 text-slate-600 sm:text-base">
                {current.description}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {current.detail.map((item) => (
                  <li key={item} className="rounded-md border border-[#d5dbe3] px-2.5 py-1 text-[0.8rem] font-medium text-slate-600">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#e4e9ef] px-5 py-4 sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={() => setActiveStep(Math.max(activeStep - 1, 0))}
            disabled={isFirst}
            className="min-h-10 rounded-lg px-3 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#07152e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:pointer-events-none disabled:opacity-40"
          >
            Previous step
          </button>
          <button
            type="button"
            onClick={() => setActiveStep(isLast ? 0 : activeStep + 1)}
            className="min-h-10 rounded-lg bg-[#07152e] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#13274a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {isLast ? "Back to step 1" : "Next step"}
          </button>
        </div>
      </div>
    </div>
  );
}
