"use client";

import { createContext, useContext } from "react";
import type { AppId } from "@/lib/apps";

type WindowCtx = { id: AppId; active: boolean };

export const WindowContext = createContext<WindowCtx | null>(null);

/** Inside an app: which window am I in, and is it visible (not minimised)? */
export function useWindow() {
  const ctx = useContext(WindowContext);
  if (!ctx) throw new Error("useWindow must be used inside a <Window>");
  return ctx;
}
