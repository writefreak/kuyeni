"use client";
import Image from "next/image";

export interface CatCardsProps {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt?: string;
  badgeText?: string;
  isSelected?: boolean;
  onAction?: (id: string) => void;
  className?: string;
}

export default function CatCards({
  id,
  title,
  description,
  imageSrc,
  imageAlt,
  badgeText,
  isSelected = false,
  onAction,
  className = "",
}: CatCardsProps) {
  return (
    <article
      className={`group relative flex h-full w-full shrink-0 flex-col overflow-hidden rounded-4xl border bg-white text-left transition-shadow hover:shadow-md md:w-64 ${className}`}
    >
      <div className="p-2.5 pb-2 md:pb-4">
        <div className="relative aspect-6/5 overflow-hidden rounded-2xl bg-slate-100 sm:aspect-3/2">
          <Image
            src={imageSrc}
            alt={imageAlt ?? title}
            fill
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 639px) 214px, 294px"
          />

          {badgeText && (
            <span className="liquid-glass absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold text-text-primary">
              {badgeText}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-4 pt-4 pb-4 sm:pt-5">
        <h3 className="line-clamp-1 text-sm font-semibold leading-snug text-text-primary md:text-lg">
          {title}
        </h3>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-text-secondary md:text-sm">
          {description}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onAction?.(id)}
        aria-pressed={isSelected}
        aria-label={title}
        className="absolute inset-0 z-10 cursor-pointer rounded-4xl outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
      />
    </article>
  );
}
