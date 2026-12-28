"use client";

import { useEffect, useState } from "react";

const CONSENT_KEY = "yecara_cookie_consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(CONSENT_KEY);
    if (!saved) setVisible(true);
  }, []);

  const handleChoice = (choice: "accepted" | "rejected") => {
    localStorage.setItem(CONSENT_KEY, choice);
    setVisible(false);
    window.dispatchEvent(new Event("cookie-consent-updated"));
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed bottom-4 left-4 right-4 sm:right-auto z-50 w-auto sm:w-full max-w-sm rounded-2xl liquid-glass p-4 sm:p-5 flex flex-col gap-4"
    >
      <div className="space-y-1">
        <p className="text-sm font-semibold text-text-primary">
          Your Cookie Preferences
        </p>
        <p className="text-xs sm:text-sm leading-relaxed text-text-secondary">
          We keep a few essential cookies on to power your cart and checkout.
          Allow optional ones so we can improve the store and show you better
          finds.
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => handleChoice("rejected")}
          className="flex-1 rounded-full border border-border px-4 py-2 text-xs font-semibold text-text-primary hover:bg-bg-secondary transition-colors"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => handleChoice("accepted")}
          className="flex-1 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-accent-hover transition-colors"
        >
          Accept All
        </button>
      </div>
    </div>
  );
}
