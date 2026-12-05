"use client";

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
      className={`group w-72 sm:w-80 shrink-0 rounded-md bg-surface border transition-colors overflow-hidden flex flex-col ${
        isSelected
          ? "border-accent ring-2 ring-accent/20"
          : "border-border hover:border-text-muted"
      } ${className}`}
    >
      <div className="relative h-52 w-full bg-bg-secondary overflow-hidden">
        <Image
          src={imageSrc}
          alt={imageAlt ?? title}
          fill
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 288px, 320px"
        />
        {badgeText && (
          <span className="absolute top-3 right-3 liquid-glass text-xs font-semibold text-text-primary px-3 py-1 rounded-full">
            {badgeText}
          </span>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-text-primary">{title}</h3>
          <p className="mt-1 text-sm text-text-secondary line-clamp-2">
            {description}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onAction?.(id)}
          className="mt-5 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          <span>{actionLabel}</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
}
