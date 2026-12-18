"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import Sidebar from "./Sidebar";
import MobileNav from "./MobileNav";

interface AdminShellProps {
  children: ReactNode;
}

export default function AdminShell({ children }: AdminShellProps) {
  return (
    <div className="min-h-screen bg-accent-soft/10 text-text-primary flex flex-col lg:flex-row">
      <div className="hidden lg:block lg: lg:shrink-0">
        <motion.div
          key="shell-sidebar"
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="h-full"
        >
          <Sidebar isTraditional />
        </motion.div>
      </div>

      <MobileNav />

      <motion.main
        key="main-sidebar"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="flex-1 min-w-0 w-full px-4 md:px-6 py-6 sm:py-8 space-y-6"
      >
        {children}
      </motion.main>
    </div>
  );
}
