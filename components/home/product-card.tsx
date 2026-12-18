import Image from "next/image";
import Link from "next/link";
import { formatNaira, type ProductItem } from "../../data/storeData";

interface ProductCardProps {
  product: ProductItem;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex h-full w-full flex-col overflow-hidden rounded-4xl border bg-white text-left transition-shadow hover:shadow-md"
    >
      <div className="p-2.5 pb-2 md:pb-4">
        <div className="relative aspect-6/5 overflow-hidden rounded-2xl bg-slate-100 sm:aspect-3/2">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 639px) 214px, 294px"
          />

          {product.category && (
            <span className="liquid-glass absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold text-text-primary">
              {product.category}
            </span>
          )}

          <p className="absolute bottom-3 right-3 rounded-full bg-white px-3 py-1.5 font-heading text-sm font-extrabold text-text-primary shadow-sm md:text-base">
            {formatNaira(product.price)}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-4 pt-4 pb-2 sm:pt-5">
        <h3 className="line-clamp-1 text-sm font-semibold leading-snug text-text-primary md:text-lg">
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-text-secondary md:text-sm">
          {product.description}
        </p>
      </div>

      <div className="flex items-center justify-end p-3">
        <span className="inline-flex items-center rounded-full bg-accent px-3 py-2.5 text-xs font-medium text-white transition-colors group-hover:bg-accent-hover md:px-4 md:text-xs">
          View Product
        </span>
      </div>
    </Link>
  );
}
