"use client";

import { useEffect } from "react";
import { mobileToast } from "@/lib/content";
import { useIsMobile } from "@/lib/hooks";
import { useDesktop } from "@/lib/windowStore";

/** Global toast ("Copied", mobile hint). */
export function Toast() {
  const toast = useDesktop((s) => s.toast);
  return (
    <div
      aria-live="polite"
      className="pointer-events-none absolute inset-x-0 bottom-[68px] z-[9600] flex justify-center px-3"
    >
      {toast && (
        <p
          key={toast.id}
          className="toast-in max-w-md rounded-lg border-2 border-ink bg-paper px-4 py-2.5 text-center font-mono text-sm text-ink shadow-hard"
        >
          {toast.message}
        </p>
      )}
    </div>
  );
}

const SEEN_KEY = "faiza-os:mobile-hint";

/** One-time hint on phones. */
export function MobileHint() {
  const isMobile = useIsMobile();
  const showToast = useDesktop((s) => s.showToast);

  useEffect(() => {
    if (!isMobile) return;
    try {
      if (localStorage.getItem(SEEN_KEY)) return;
    } catch {
      /* storage blocked: show it anyway */
    }
    const t = window.setTimeout(() => {
      showToast(mobileToast, 6000);
      try {
        localStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* ignore */
      }
    }, 600);
    return () => window.clearTimeout(t);
  }, [isMobile, showToast]);

  return null;
}
