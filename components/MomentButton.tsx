"use client";

import { useEffect, useRef, useState } from "react";
import { LifeBuoy, X, Phone } from "lucide-react";

const GROUND = [
  { n: 5, text: "Name 5 things you can see." },
  { n: 4, text: "Notice 4 things you can feel, like your feet on the floor." },
  { n: 3, text: "Listen for 3 things you can hear." },
  { n: 2, text: "Find 2 things you can smell, or like the smell of." },
  { n: 1, text: "Name 1 thing you can taste, or 1 kind thing about yourself." },
];

export function MomentButton() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"ground" | "breathe">("ground");
  const [step, setStep] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); prev?.focus?.(); };
  }, [open]);

  const show = () => { setStep(0); setTab("ground"); setOpen(true); };

  return (
    <>
      {/* phone: a bar that takes its own space, so nothing sits underneath it */}
      <div className="sticky bottom-0 z-40 border-t border-black/5 bg-white/95 px-3 py-2 backdrop-blur sm:hidden dark:border-white/10 dark:bg-[#0f1714]/95">
        <button
          type="button"
          onClick={show}
          data-testid="moment-btn-m"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1f3a33] px-4 py-2.5 text-sm font-semibold text-white dark:bg-[#2f7d6b]"
        >
          <LifeBuoy size={16} aria-hidden /> I need a moment
        </button>
      </div>

      <button
        type="button"
        onClick={show}
        className="fixed bottom-4 right-4 z-40 hidden items-center gap-2 rounded-full bg-[#1f3a33] px-4 py-2.5 text-sm font-semibold text-white shadow-lg ring-1 ring-white/20 transition hover:bg-[#2f7d6b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2f7d6b] sm:inline-flex"
        data-testid="moment-btn"
      >
        <LifeBuoy size={16} aria-hidden /> I need a moment
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-3 sm:items-center" onClick={() => setOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="A moment to settle"
            data-testid="moment-dialog"
            onClick={(e) => e.stopPropagation()}
            className="moment-panel w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-gray-800">Take a moment</h2>
                <p className="text-sm text-gray-600">Nothing to fix. Just slow down for a minute.</p>
              </div>
              <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label="Close" className="rounded-full p-1.5 text-gray-600 hover:bg-gray-100"><X size={20} /></button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-gray-100 p-1 text-sm font-semibold" role="tablist">
              <button role="tab" aria-selected={tab === "ground"} onClick={() => setTab("ground")} className={`rounded-lg py-2 ${tab === "ground" ? "bg-white text-[#1f3a33] shadow" : "text-gray-600"}`}>5-4-3-2-1 grounding</button>
              <button role="tab" aria-selected={tab === "breathe"} onClick={() => setTab("breathe")} className={`rounded-lg py-2 ${tab === "breathe" ? "bg-white text-[#1f3a33] shadow" : "text-gray-600"}`}>Breathe</button>
            </div>

            {tab === "ground" ? (
              <div className="mt-5 text-center">
                <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#2f7d6b]/15 text-4xl font-extrabold text-[#1f3a33]" aria-hidden>{GROUND[step].n}</div>
                <p className="mt-4 min-h-[3rem] text-base text-gray-800" aria-live="polite">{GROUND[step].text}</p>
                <p className="mt-1 text-xs text-gray-500">Step {step + 1} of {GROUND.length}. Take your time.</p>
                <div className="mt-4 flex justify-center gap-2">
                  <button disabled={step === 0} onClick={() => setStep(step - 1)} className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 disabled:opacity-40">Back</button>
                  {step < GROUND.length - 1 ? (
                    <button onClick={() => setStep(step + 1)} className="rounded-xl bg-[#2f7d6b] px-5 py-2 text-sm font-semibold text-white hover:bg-[#276a5a]">Next</button>
                  ) : (
                    <button onClick={() => setOpen(false)} className="rounded-xl bg-[#2f7d6b] px-5 py-2 text-sm font-semibold text-white hover:bg-[#276a5a]">I feel a bit steadier</button>
                  )}
                </div>
              </div>
            ) : (
              <div className="mt-5 text-center">
                <div className="relative mx-auto grid h-36 w-36 place-items-center">
                  <div className="moment-orb absolute inset-0 rounded-full bg-[#2f7d6b]/25" aria-hidden />
                  <div className="moment-orb-core grid h-20 w-20 place-items-center rounded-full bg-[#2f7d6b] text-xs font-semibold text-white" aria-hidden />
                </div>
                <p className="mt-4 text-base text-gray-800">Breathe in as the circle grows, out as it shrinks.</p>
                <p className="mt-1 text-xs text-gray-500">About 4 seconds in, 4 seconds out. Do it for a minute.</p>
              </div>
            )}

            <div className="mt-5 rounded-2xl bg-[#2f7d6b]/10 p-3 text-sm text-gray-800">
              <p className="font-semibold">Need to talk to someone now?</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <a href="tel:16328" className="inline-flex items-center gap-1.5 rounded-full bg-[#1f3a33] px-3 py-1.5 text-xs font-semibold text-white"><Phone size={14} aria-hidden /> Hotline 16328</a>
                <a href="tel:123" className="inline-flex items-center gap-1.5 rounded-full border border-[#1f3a33]/40 bg-white px-3 py-1.5 text-xs font-semibold text-[#1f3a33]"><Phone size={14} aria-hidden /> Emergency 123</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
