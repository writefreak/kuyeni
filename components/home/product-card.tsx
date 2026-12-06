import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatNaira, type ProductItem } from "../../data/storeData";

interface ProductCardProps {
  product: ProductItem;
  onSelect?: (product: ProductItem) => void;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group relative block w-full aspect-[3/4] rounded-2xl overflow-hidden text-left cursor-pointer"
    >
      <Image
        src={product.image}
        alt={product.name}
        fill
        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
        sizes="(max-width: 767px) 240px, 240px"
      />

      <span className="relative z-10 h-full p-2.5 flex flex-col justify-between text-white">
        <span className="flex items-center justify-between gap-2">
          {product.category ? (
            <span className="liquid-glass text-[11px] font-semibold text-text-primary px-2.5 py-1 rounded-full">
              {product.category}
            </span>
          ) : (
            <span />
          )}

          <span
            aria-hidden="true"
            className="hidden md:flex items-center justify-center h-8 w-8 shrink-0 rounded-full liquid-glass text-black"
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </span>

        <span className="block rounded-xl border border-white/20 bg-black/35 backdrop-blur-md p-3">
          <span className="text-sm font-bold leading-snug text-balance line-clamp-2 min-h-[2lh]">
            {product.name}
          </span>
          <span className="mt-1 text-xs text-white/85 text-pretty line-clamp-2 min-h-[2lh]">
            {product.summary}
          </span>
          <span className="mt-2 block text-base font-extrabold font-heading">
            {formatNaira(product.price)}
          </span>
        </span>
      </span>
    </Link>
  );
}
