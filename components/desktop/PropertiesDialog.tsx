"use client";

import { useEffect, useRef } from "react";
import { APPS, DESKTOP_ICONS } from "@/lib/apps";
import { iconProperties } from "@/lib/content";
import { useFavourites, useIconMenu } from "@/lib/iconStore";
import { useDesktop } from "@/lib/windowStore";
import { AppIcon } from "@/components/icons/AppIcons";
import { CloseIcon } from "@/components/icons/UiIcons";

/** "<Name> Properties": what a desktop icon is and what it opens (right-click → Properties). */
export function PropertiesDialog() {
  const id = useIconMenu((s) => s.properties);
  const close = useIconMenu((s) => s.closeProperties);
  const favourites = useFavourites((s) => s.favourites);
  const open = useDesktop((s) => s.open);
  const okRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!id) return;
    okRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [id, close]);

  if (!id) return null;
  const icon = DESKTOP_ICONS.find((i) => i.opens === id);
  const props = iconProperties[id];
  if (!icon || !props) return null;

  const rows = [
    { label: "Type", value: props.type },
    { label: "Opens", value: APPS[id].title },
    { label: "Location", value: "Desktop" },
    { label: "Favourite", value: favourites.includes(id) ? "Yes" : "No" },
  ];

  return (
    <div
      className="fixed inset-0 z-[9700] grid place-items-center bg-ink/20 p-4"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="properties-title"
        className="w-[380px] max-w-full rounded-xl border-2 border-ink bg-window-bg shadow-window"
        onKeyDown={(e) => {
          // Keep Tab inside the dialog.
          if (e.key !== "Tab") return;
          const f = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("button"));
          const first = f[0];
          const last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last?.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first?.focus();
          }
        }}
      >
        <div className="m-1 flex h-10 items-center gap-2 rounded-md border-2 border-ink bg-titlebar pl-3 pr-1">
          <h2
            id="properties-title"
            className="min-w-0 flex-1 truncate font-mono text-base font-bold text-ink"
          >
            {icon.label} Properties
          </h2>
          <button
            type="button"
            aria-label="Close properties"
            onClick={() => close()}
            className="grid h-7 w-8 place-items-center rounded-md border-2 border-ink bg-white/70 text-ink hover:bg-[#F8D9D2]"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="space-y-4 p-4">
          <div className="flex items-center gap-3 border-b-2 border-ink/15 pb-4">
            <AppIcon kind={icon.icon} size={44} />
            <p className="font-mono text-lg font-bold text-ink">{icon.label}</p>
          </div>

          <dl className="grid grid-cols-[90px_1fr] gap-x-3 gap-y-2 text-sm">
            {rows.map((r) => (
              <div key={r.label} className="contents">
                <dt className="font-mono text-xs leading-5 text-ink-muted">{r.label}</dt>
                <dd className="text-ink">{r.value}</dd>
              </div>
            ))}
          </dl>

          <div className="border-t-2 border-ink/15 pt-4">
            <p className="mb-1 font-mono text-xs text-ink-muted">Description</p>
            <p className="text-sm leading-relaxed text-ink-soft">{props.description}</p>
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                close(false);
                open(id);
              }}
              className="min-h-[40px] rounded-md border-2 border-ink bg-white px-4 font-mono text-sm font-bold text-ink shadow-hard hover:bg-purple-soft"
            >
              Open
            </button>
            <button
              ref={okRef}
              type="button"
              onClick={() => close()}
              className="min-h-[40px] rounded-md border-2 border-ink bg-purple px-5 font-mono text-sm font-bold text-white shadow-hard hover:brightness-110"
            >
              OK
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
