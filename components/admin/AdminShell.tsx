"use client";

import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import Sidebar from "./Sidebar";
import MobileNav from "./MobileNav";

interface AdminShellProps {
  children: ReactNode;
}

export default function AdminShell({ children }: AdminShellProps) {
  const [isTraditional, setIsTraditional] = useState(false);

  return (
    <div
      className={`min-h-screen bg-surface text-text-primary flex flex-col ${
        isTraditional ? "lg:flex-row" : ""
      }`}
    >
      <div
        className={
          isTraditional
            ? "hidden lg:block lg:w-64 lg:shrink-0"
            : "hidden lg:block top-0 z-30"
        }
      >
        <motion.div
          key={isTraditional ? "shell-sidebar" : "shell-pill"}
          initial={{
            opacity: 0,
            x: isTraditional ? -8 : 0,
            y: isTraditional ? 0 : -6,
          }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <Sidebar
            isTraditional={isTraditional}
            onToggleLayout={() => setIsTraditional((prev) => !prev)}
          />
        </motion.div>
      </div>

      <MobileNav />

      <motion.main
        key={isTraditional ? "main-sidebar" : "main-pill"}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="flex-1 min-w-0 w-full px-4 sm:px-10 lg:px-14 py-6 sm:py-8 space-y-6"
      >
        {children}
      </motion.main>
    </div>
  );
}
