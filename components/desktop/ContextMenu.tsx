"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

const MARGIN = 8;

export const menuItemClass =
  "flex h-10 w-full items-center gap-2.5 px-3 text-left font-mono text-sm text-ink hover:bg-purple-soft focus-visible:bg-purple-soft focus-visible:outline-none";

const ITEM_SELECTOR = '[role="menuitem"], [role="menuitemradio"]';

/**
 * A right-click menu at (x, y), flipped to stay on screen. Focuses its first item, moves with the
 * arrow keys, and closes on Escape/Tab, an outside press, scroll, resize or leaving the page.
 * `onClose(true)` means "put focus back where it was".
 */
export function ContextMenu({
  x,
  y,
  label,
  width = 220,
  onClose,
  children,
}: {
  x: number;
  y: number;
  label: string;
  width?: number;
  onClose: (restoreFocus?: boolean) => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);

  // Place the menu at the pointer, flipped or nudged so it stays on screen.
  useLayoutEffect(() => {
    if (!ref.current) return;
    const { width, height } = ref.current.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const left = x + width + MARGIN > vw ? Math.max(MARGIN, x - width) : x;
    const top = y + height + MARGIN > vh ? Math.max(MARGIN, y - height) : y;
    setPos({ left, top });
  }, [x, y]);

  // Focus the first item once the menu is placed (it can't take focus while still hidden).
  useEffect(() => {
    if (pos) ref.current?.querySelector<HTMLElement>(ITEM_SELECTOR)?.focus({ preventScroll: true });
  }, [pos]);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) onClose();
    };
    const onDismiss = () => onClose();
    document.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("resize", onDismiss);
    window.addEventListener("blur", onDismiss);
    document.addEventListener("scroll", onDismiss, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("resize", onDismiss);
      window.removeEventListener("blur", onDismiss);
      document.removeEventListener("scroll", onDismiss, true);
    };
  }, [onClose]);

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const items = Array.from(ref.current?.querySelectorAll<HTMLElement>(ITEM_SELECTOR) ?? []);
    const i = items.indexOf(document.activeElement as HTMLElement);
    let next = -1;
    if (e.key === "ArrowDown") next = (i + 1) % items.length;
    else if (e.key === "ArrowUp") next = (i - 1 + items.length) % items.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = items.length - 1;
    else if (e.key === "Escape" || e.key === "Tab") {
      e.preventDefault();
      onClose(true);
      return;
    }
    if (next >= 0) {
      e.preventDefault();
      items[next]?.focus();
    }
  }

  return (
    <div
      ref={ref}
      onKeyDown={onKeyDown}
      onContextMenu={(e) => e.preventDefault()}
      style={{
        left: pos?.left ?? x,
        top: pos?.top ?? y,
        width,
        visibility: pos ? "visible" : "hidden",
      }}
      className="fixed z-[9600] overflow-hidden rounded-lg border-2 border-ink bg-window-bg py-1 shadow-hard"
    >
      <ul role="menu" aria-label={label}>
        {children}
      </ul>
    </div>
  );
}

export function MenuSeparator() {
  return <li role="separator" className="my-1 border-t-2 border-ink/15" />;
}
