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
  PanelLeft,
  ShoppingBag,
} from "lucide-react";
import { useState } from "react";

interface NavItem {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
}

import { useClerk, useUser } from "@clerk/nextjs";
const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Categories", href: "/admin/categories", icon: FolderTree },
];

interface SidebarProps {
  onNavigate?: () => void;
  isTraditional?: boolean;
  onToggleLayout?: () => void;
}

export default function Sidebar({
  onNavigate,
  isTraditional = false,
  onToggleLayout,
}: SidebarProps) {
  const pathname = usePathname();

  function isActive(href: string): boolean {
    if (href === "/admin") {
      return pathname === "/admin";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, isLoaded } = useUser();
  const email = user?.primaryEmailAddress?.emailAddress ?? "";
  const initials = email.slice(0, 2).toUpperCase();
  const { signOut } = useClerk();

  async function handleLogout() {
    onNavigate?.();
    await signOut({ redirectUrl: "/sign-in" });
  }
  return (
    <header
      className={
        isTraditional
          ? "w-full lg:w-64 lg:sticky lg:top-0 lg:h-dvh bg-surface border-b lg:border-b-0 lg:border-r border-border py-3 px-4 sm:px-6 lg:p-5 flex flex-col justify-between"
          : "w-full py-3 px-4 sm:px-6 lg:px-8"
      }
    >
      <div
        className={
          isTraditional
            ? "flex flex-col gap-6"
            : "max-w-6xl mx-auto flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 px-4 py-2.5"
        }
      >
        <div className="flex items-center justify-between lg:justify-start">
          <Link
            href="/admin"
            onClick={onNavigate}
            className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
          >
            <Image
              src="/kuyeni.png"
              alt="KUYENI logo"
              width={132}
              height={34}
              className="h-10 md:h-14 w-auto object-contain"
              priority
            />
          </Link>
        </div>

        <nav
          aria-label="Admin navigation"
          className={
            isTraditional
              ? "flex flex-col gap-1"
              : "flex flex-wrap lg:flex-nowrap items-center gap-1 rounded-2xl lg:rounded-full bg-neutral-100 p-1"
          }
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`relative flex items-center gap-2 px-4 py-2 text-sm transition-colors whitespace-nowrap  focus-visible:outline-text-primary ${
                  isTraditional
                    ? "rounded-2xl px-3.5 py-3 gap-3"
                    : "rounded-xl lg:rounded-full"
                } ${
                  active
                    ? isTraditional
                      ? "text-text-primary font-semibold"
                      : "text-white font-semibold"
                    : "text-text-secondary hover:text-text-primary font-medium"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="admin-sidebar-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className={
                      isTraditional
                        ? "absolute inset-0 rounded-2xl bg-accent-soft border border-accent/25"
                        : "absolute inset-0 rounded-xl lg:rounded-full bg-accent hover:text-white"
                    }
                  />
                ) : null}
                {/* <Icon
                  className={`relative z-10 h-4 w-4 shrink-0 ${
                    active
                      ? isTraditional
                        ? "text-text-primary"
                        : "text-white"
                      : "text-text-muted"
                  }`}
                /> */}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div
          className={
            isTraditional
              ? "flex flex-col gap-2 pt-4 border-t border-border"
              : "flex items-center justify-end gap-2 shrink-0"
          }
        >
          <button
            type="button"
            aria-label="Open profile menu"
            aria-haspopup="menu"
            aria-expanded={profileOpen}
            onClick={() => setProfileOpen((prev) => !prev)}
            className="relative block h-11 w-11 text-white font-bold text-base cursor-pointer overflow-hidden rounded-full border border-border bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
          >
            {isLoaded ? initials : ""}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-100 hover:bg-accent px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
          >
            <LogOut className="h-4 w-4 shrink-0 text-text-muted" />
            <span>Log out</span>
          </button>
          {/* {onToggleLayout ? (
            <button
              type="button"
              onClick={onToggleLayout}
              aria-pressed={isTraditional}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-100 hover:bg-accent h-9 w-9 text-sm font-medium text-text-secondary hover:text-white transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
            > */}
          {/* <PanelLeft className="h-3.5 w-3.5 shrink-0 text-text-muted" /> */}
          {/* <span>{isTraditional ? "Pill bar" : "Sidebar"}</span> */}
          {/* </button>
          ) : null} */}
        </div>
      </div>
    </header>
  );
}
