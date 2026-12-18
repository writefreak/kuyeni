"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  animate,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  type AnimationPlaybackControls,
} from "framer-motion";
import type { ProductItem } from "../../data/storeData";
import ProductCard from "../home/product-card";
import { getRelatedProducts } from "../../app/(admin)/admin/actions";

interface RelatedProductsCarouselProps {
  products?: ProductItem[];
  excludeProductId?: string;
  categoryId?: string;
  durationSeconds?: number;
}

export default function RelatedProductsCarousel({
  products,
  excludeProductId,
  categoryId,
  durationSeconds = 36,
}: RelatedProductsCarouselProps) {
  const [items, setItems] = useState<ProductItem[]>(products ?? []);
  const [loading, setLoading] = useState(!products);

  const trackRef = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  const activeIndexRef = useRef(0);
  const animRef = useRef<AnimationPlaybackControls | null>(null);
  const x = useMotionValue(0);
  const reduceMotion = useReducedMotion();

  const [paused, setPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (products) {
      setItems(products);
      setLoading(false);
      return;
    }

    let active = true;

    async function load() {
      setLoading(true);
      const res = await getRelatedProducts(excludeProductId, categoryId);
      if (active && res.ok) {
        setItems(
          res.data.map((item) => ({
            ...item,
            description: item.description ?? "",
          })),
        );
      }
      if (active) {
        setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [products, excludeProductId, categoryId]);

  const count = items.length;
  const loopItems = useMemo(
    () => (count > 1 ? [...items, ...items] : items),
    [items, count],
  );

  const syncDot = useCallback(
    (wrappedX: number, halfWidth: number) => {
      if (count <= 1 || halfWidth <= 0) return;
      const step = halfWidth / count;
      const nextIndex = Math.round(-wrappedX / step) % count;
      if (nextIndex !== activeIndexRef.current) {
        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
    },
    [count],
  );

  const moveTo = useCallback(
    (value: number) => {
      if (!trackRef.current || count <= 1) return;
      const halfWidth = trackRef.current.scrollWidth / 2;
      if (!halfWidth) return;

      const wrapped = ((value % halfWidth) - halfWidth) % halfWidth;
      x.set(wrapped);
      syncDot(wrapped, halfWidth);
    },
    [count, x, syncDot],
  );

  useAnimationFrame((_, delta) => {
    if (paused || reduceMotion || count <= 1 || !trackRef.current) return;

    const halfWidth = trackRef.current.scrollWidth / 2;
    if (!halfWidth) return;

    const pixelsPerMs = halfWidth / (durationSeconds * 1000);
    moveTo(x.get() - pixelsPerMs * delta);
  });

  useEffect(() => {
    return () => animRef.current?.stop();
  }, []);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (count <= 1) return;
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || e.deltaX === 0) return;
    e.preventDefault();
    animRef.current?.stop();
    moveTo(x.get() - e.deltaX);
  };

  const goTo = (dotIndex: number) => {
    if (!trackRef.current || count <= 1) return;
    const halfWidth = trackRef.current.scrollWidth / 2;
    if (!halfWidth) return;

    const step = halfWidth / count;
    const target = -dotIndex * step;
    const current = x.get();

    let diff = target - current;
    if (diff > halfWidth / 2) diff -= halfWidth;
    if (diff < -halfWidth / 2) diff += halfWidth;

    animRef.current?.stop();
    animRef.current = animate(current, current + diff, {
      duration: reduceMotion ? 0 : 0.55,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => moveTo(latest),
    });
  };

  if (loading) {
    return (
      <div className="flex gap-4 overflow-hidden py-2">
        {Array.from({ length: 3 }).map((_, idx) => (
          <div
            key={idx}
            className="h-72 w-[78%] shrink-0 rounded-4xl border border-border bg-surface animate-pulse md:w-[30%]"
          />
        ))}
      </div>
    );
  }

  if (count === 0) {
    return null;
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Other items you might like"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onTouchCancel={() => setPaused(false)}
      onWheel={handleWheel}
    >
      <div className="relative overflow-hidden py-2">
        <motion.div
          ref={trackRef}
          style={{ x }}
          onPointerDownCapture={() => {
            animRef.current?.stop();
            dragged.current = false;
          }}
          onPan={(_, info) => {
            if (Math.abs(info.offset.x) > 5) dragged.current = true;
            moveTo(x.get() + info.delta.x);
          }}
          onClickCapture={(e) => {
            if (dragged.current) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
          onDragStart={(e) => e.preventDefault()}
          className="flex gap-4 transform-gpu will-change-transform touch-pan-y select-none cursor-grab active:cursor-grabbing"
        >
          {loopItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              onDragStart={(e) => e.preventDefault()}
              className="w-[78%] shrink-0 select-none md:w-[30%]"
            >
              <ProductCard product={item} />
            </div>
          ))}
        </motion.div>
      </div>

      {count > 1 && (
        <div className="mt-5 flex items-center justify-center">
          {Array.from({ length: count }).map((_, dotIndex) => (
            <button
              key={dotIndex}
              type="button"
              onClick={() => goTo(dotIndex)}
              aria-label={`Go to slide ${dotIndex + 1}`}
              aria-current={dotIndex === activeIndex}
              className="flex h-5 items-center px-1 cursor-pointer"
            >
              <motion.span
                initial={false}
                animate={{
                  width: dotIndex === activeIndex ? 20 : 6,
                  opacity: dotIndex === activeIndex ? 1 : 0.45,
                }}
                transition={{ type: "spring", stiffness: 500, damping: 38 }}
                className={`block h-1.5 rounded-full ${
                  dotIndex === activeIndex ? "bg-accent" : "bg-gray-400"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
