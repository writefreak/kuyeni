import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export interface CatCardsProps {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt?: string;
  badgeText?: string;
  actionLabel?: string;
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
  actionLabel = "Explore",
  isSelected = false,
  onAction,
  className = "",
}: CatCardsProps) {
  return (
    <article
      onClick={() => onAction?.(id)}
      // className={`group relative w-72 sm:w-80 aspect-[16/10] shrink-0 rounded-2xl liquid-glass border transition-colors overflow-hidden cursor-pointer ${
      className={`group relative w-52 sm:w-80 aspect-[3/4] sm:aspect-[16/10] shrink-0 rounded-2xl liquid-glass border transition-colors overflow-hidden cursor-pointer ${
        isSelected
          ? "border-accent ring-2 ring-accent/20"
          : "border-border hover:border-text-muted"
      } ${className}`}
    >
      <Image
        src={imageSrc}
        alt={imageAlt ?? title}
        fill
        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
        sizes="(max-width: 640px) 208px, 320px"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-black/80 via-black/35 to-black/15"
      />

      <div className="relative z-10 h-full p-4 flex flex-col justify-between text-white">
        <div className="flex items-center justify-between gap-2">
          {badgeText ? (
            <span className="liquid-glass text-xs font-semibold text-text-primary px-3 py-1 rounded-full">
              {badgeText}
            </span>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onAction?.(id);
            }}
            className="inline-flex items-center gap-1 py-1 px-2.5 rounded-full bg-accent hover:bg-accent-hover text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>{actionLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div>
          <h3 className="text-base sm:text-lg font-bold leading-snug">
            {title}
          </h3>
          <p className="mt-0.5 text-xs text-white/85 line-clamp-2">
            {description}
          </p>
        </div>
      </div>
    </article>
  );
}
