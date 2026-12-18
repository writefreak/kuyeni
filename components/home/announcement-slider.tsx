"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnnouncementsPayload } from "../../lib/announcements";

const AUTO_ADVANCE_MS = 7000;

export function AnnouncementSlider({ data }: { data: AnnouncementsPayload }) {
  const { showBar, items } = data;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = items.length;
  const safeIndex = count > 0 ? index % count : 0;

  useEffect(() => {
    if (!showBar || count <= 1 || paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [showBar, count, paused]);

  if (!showBar || count === 0) return null;

  const current = items[safeIndex];

  function prev() {
    setIndex((i) => (i - 1 + count) % count);
  }

  function next() {
    setIndex((i) => (i + 1) % count);
  }

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function onTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const deltaX =
      (e.changedTouches[0]?.clientX ?? touchStartX.current) -
      touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 36) return;
    if (deltaX < 0) next();
    else prev();
  }

  return (
    <section
      aria-label="Store announcements"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative z-30 w-full border-y border-neutral-900/10 bg-[#0b1f4b] text-white"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 md:px-10 md:py-3">
        {count > 1 ? (
          <button
            type="button"
            onClick={prev}
            aria-label="Previous announcement"
            className="shrink-0 rounded-full p-1.5 text-white/75 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>
        ) : (
          <span className="w-6 shrink-0 hidden sm:block" aria-hidden="true" />
        )}

        <div className="relative min-w-0 flex-1 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto flex max-w-3xl flex-col items-center justify-center gap-1 text-center sm:flex-row sm:gap-2.5"
            >
              <p className="text-[11px] font-medium leading-snug text-white/95 sm:text-xs md:text-[13px] md:leading-relaxed">
                {current.message}
              </p>
              {current.linkHref && (
                <a
                  href={current.linkHref}
                  className="shrink-0 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-white transition-colors hover:bg-white/25 sm:text-xs"
                >
                  {current.linkLabel || "Learn more"}
                </a>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {count > 1 ? (
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={next}
              aria-label="Next announcement"
              className="rounded-full p-1.5 text-white/75 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
          </div>
        ) : (
          <span className="w-6 shrink-0 hidden sm:block" aria-hidden="true" />
        )}
      </div>

      {count > 1 && (
        <div className="flex items-center justify-center gap-1.5 pb-2">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show announcement ${i + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                i === safeIndex
                  ? "w-4 bg-white"
                  : "w-1.5 bg-white/35 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
