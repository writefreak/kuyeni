"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  FolderTree,
  LayoutDashboard,
  LogOut,
  Package,
  ShoppingBag,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Categories", href: "/admin/categories", icon: FolderTree },
];

interface SidebarProps {
  onNavigate?: () => void;
}

export default function Sidebar({ onNavigate }: SidebarProps) {
  const pathname = usePathname();

  function isActive(href: string): boolean {
    if (href === "/admin") {
      return pathname === "/admin";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <aside className="flex h-full w-full flex-col justify-between bg-surface border-r border-border p-4 sm:p-5">
      <div className="space-y-6">
        <div className="bg-surface border border-border rounded-2xl px-3.5 py-2.5 inline-flex items-center">
          <Image
            src="/kuyeni.png"
            alt="KUYENI logo"
            width={136}
            height={36}
            className="h-7 w-auto object-contain"
            priority
          />
        </div>

        <nav aria-label="Admin navigation" className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`relative flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary ${
                  active
                    ? "text-text-primary font-semibold"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="admin-sidebar-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-2xl bg-accent-soft border border-accent/25"
                  />
                ) : null}
                <Icon
                  className={`relative z-10 h-4 w-4 shrink-0 ${
                    active ? "text-text-primary" : "text-text-muted"
                  }`}
                />
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-border">
        <Link
          href="/admin/login"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-bg-secondary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
        >
          <LogOut className="h-4 w-4 shrink-0 text-text-muted" />
          <span>Log out</span>
        </Link>
      </div>
    </aside>
  );
}
