import { ShoppingBag } from "lucide-react";
import { CATEGORIES, STORE_INFO } from "../data/storeData";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border py-12 px-4 md:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-border">
        <div>
          <a
            href="/"
            className="flex items-center gap-2.5 text-text-primary font-heading font-extrabold text-xl tracking-tight"
          >
            <div className="h-12 md:h-14">
              <img
                src="/kuyeni.png"
                alt="Kuyeni Logo"
                className="h-full w-full object-cover"
              />
            </div>
          </a>
          <p className="mt-3 text-sm text-text-secondary leading-relaxed max-w-xs">
            Verified everyday tech, home appliances, car gadgets, wellness
            tools, and lifestyle goods with transparent 30% deposit ordering.
          </p>
        </div>

        <div>
          <h3 className="md:text-base text-sm font-bold text-text-primary uppercase tracking-wider">
            Categories
          </h3>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-xs md:text-sm text-text-secondary">
            {CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <a
                  href="#categories"
                  className="hover:text-accent transition-colors"
                >
                  {cat.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm md:text-base font-bold text-text-primary uppercase tracking-wider">
            Customer Care
          </h3>
          <ul className="mt-3 space-y-2 text-xs md:text-sm text-text-secondary">
            <li>Website: {STORE_INFO.domain}</li>
            <li>Email: {STORE_INFO.email}</li>
            <li>WhatsApp: {STORE_INFO.whatsappDisplay}</li>
            <li>Payment Terms: 30% Now, 70% to Rider</li>
            <li>Payment Terms: 30% Now, 70% to Rider</li>
          </ul>
        </div>
      </div>

      <div className=" mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
          <p>
            © {new Date().getFullYear()} {STORE_INFO.name}. All rights reserved.
          </p>
          <Link
            href="/privacy-policy"
            className="hover:text-accent transition-colors text-xs text-text-muted"
          >
            Privacy Policy
          </Link>
        </div>
        <Link
          href="https://tagelabs.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors text-xs text-text-muted"
        >
          {" "}
          <p>Built by TageLabs.</p>
        </Link>
      </div>
      <div></div>
    </footer>
  );
}
