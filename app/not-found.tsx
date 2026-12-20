import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex h-screen overflow-hidden items-center justify-center bg-bg-primary px-4 pt-32 pb-24 md:pt-36">
      <div className="w-full max-w-xl text-center">
        <p className="text-5xl font-bold tracking-tight text-accent sm:text-8xl md:text-9xl">
          404
        </p>

        <h1 className="mt-4 text-xl font-bold tracking-tight text-text-primary sm:text-2xl md:text-3xl">
          Sorry, this page doesn't exist
        </h1>

        <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-text-secondary md:text-sm">
          The link may be broken, or the page may have moved. You can head back
          to the store and keep browsing our categories and featured products.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            <span>Explore Products</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
