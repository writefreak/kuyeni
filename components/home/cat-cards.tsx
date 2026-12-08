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
      className={`group relative aspect-9/10 w-75 shrink-0 overflow-hidden rounded-4xl border bg-slate-100 transition-shadow hover:shadow-md md:w-80 ${className}`}
    >
      <Image
        src={imageSrc}
        alt={imageAlt ?? title}
        fill
        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
        sizes="(max-width: 767px) 240px, 320px"
      />

      {badgeText && (
        <span className="liquid-glass absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold text-text-primary">
          {badgeText}
        </span>
      )}

      <div className="absolute inset-x-2.5 bottom-2.5 rounded-3xl bg-white p-4">
        <h3 className="text-sm font-semibold leading-snug text-text-primary md:text-base">
          {title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-text-secondary md:text-sm">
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
