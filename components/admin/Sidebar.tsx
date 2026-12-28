"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  CircleDollarSign,
  FolderTree,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Package,
  ShoppingBag,
} from "lucide-react";
import { useState } from "react";
import { useClerk, useUser } from "@clerk/nextjs";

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
  { label: "Exchange Rates", href: "/admin/rates", icon: CircleDollarSign },
  { label: "Announcements", href: "/admin/announcements", icon: Megaphone },
];

interface SidebarProps {
  onNavigate?: () => void;
  isTraditional?: boolean;
  onToggleLayout?: () => void;
}

export default function Sidebar({
  onNavigate,
  isTraditional = true,
  onToggleLayout,
}: SidebarProps) {
  const pathname = usePathname();
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, isLoaded } = useUser();
  const { signOut } = useClerk();

  const email = user?.primaryEmailAddress?.emailAddress ?? "";
  const initials = email.slice(0, 2).toUpperCase();

  function isActive(href: string): boolean {
    if (href === "/admin") {
      return pathname === "/admin";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  async function handleLogout() {
    onNavigate?.();
    await signOut({ redirectUrl: "/sign-in" });
  }

  return (
    <aside className="w-full lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-dvh bg-surface border-b lg:border-b-0 lg:border-r border-border py-3 px-4 sm:px-6 lg:p-5 flex flex-col justify-between gap-6">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <Link
            href="/admin"
            onClick={onNavigate}
            className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
          >
            <Image
              src="/yehkara.png"
              alt="yehkara logo"
              width={132}
              height={34}
              className="h-14 md:h-16 w-auto object-contain"
              priority
            />
          </Link>
        </div>

        <nav aria-label="Admin navigation" className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`relative flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary ${
                  active
                    ? "text-text-primary font-medium"
                    : "text-text-secondary hover:text-text-primary font-medium"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="admin-sidebar-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-2xl bg-accent border border-accent/25"
                  />
                ) : null}
                <Icon
                  className={`relative z-10 h-4 w-4 shrink-0 ${
                    active ? "text-white" : "text-text-muted"
                  }`}
                />
                <span
                  className={`relative z-10 ${active ? "text-white" : "text-text-muted"}`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-2.5 pt-4 border-t border-border">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            aria-label="Open profile menu"
            aria-haspopup="menu"
            aria-expanded={profileOpen}
            onClick={() => setProfileOpen((prev) => !prev)}
            className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
          >
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-accent text-sm font-bold text-white">
              {isLoaded ? initials : ""}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-xs font-semibold text-text-primary">
                {user?.fullName || "Admin"}
              </span>
              <span className="block truncate text-[11px] text-text-muted">
                {email}
              </span>
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-neutral-100 hover:bg-neutral-200/80 px-4 py-2.5 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
        >
          <LogOut className="h-4 w-4 shrink-0 text-text-muted" />
          <span>Log out</span>
        </button>
      </div>
    </aside>
  );
}
