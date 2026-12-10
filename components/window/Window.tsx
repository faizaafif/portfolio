"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { APPS, TASKBAR_HEIGHT } from "@/lib/apps";
import { useIsMobile } from "@/lib/hooks";
import {
  clampWindowPosition,
  resizeBounds,
  useDesktop,
  type ResizeDir,
  type WindowState,
} from "@/lib/windowStore";
import {
  BackIcon,
  CloseIcon,
  MaximizeIcon,
  MinimizeIcon,
  MonitorSmallIcon,
  RestoreIcon,
} from "@/components/icons/UiIcons";
import { WindowContext } from "./WindowContext";

type Props = { win: WindowState; focused: boolean; children: ReactNode };

/** Edge and corner grips: 8px strips on the edges, 16px squares on the corners, half outside the border. */
const RESIZE_HANDLES: { dir: ResizeDir; className: string }[] = [
  { dir: "n", className: "-top-1 left-2 right-2 h-2 cursor-ns-resize" },
  { dir: "s", className: "-bottom-1 left-2 right-2 h-2 cursor-ns-resize" },
  { dir: "e", className: "-right-1 top-2 bottom-2 w-2 cursor-ew-resize" },
  { dir: "w", className: "-left-1 top-2 bottom-2 w-2 cursor-ew-resize" },
  { dir: "nw", className: "-left-1.5 -top-1.5 h-4 w-4 cursor-nwse-resize" },
  { dir: "se", className: "-bottom-1.5 -right-1.5 h-4 w-4 cursor-nwse-resize" },
  { dir: "ne", className: "-right-1.5 -top-1.5 h-4 w-4 cursor-nesw-resize" },
  { dir: "sw", className: "-bottom-1.5 -left-1.5 h-4 w-4 cursor-nesw-resize" },
];

const RESIZE_CURSOR: Record<ResizeDir, string> = {
  n: "ns-resize",
  s: "ns-resize",
  e: "ew-resize",
  w: "ew-resize",
  nw: "nwse-resize",
  se: "nwse-resize",
  ne: "nesw-resize",
  sw: "nesw-resize",
};

export function Window({ win, focused, children }: Props) {
  const { id, x, y, width, height, minimized, z } = win;
  const meta = APPS[id];
  const isMobile = useIsMobile();
  const maximized = win.maximized || isMobile;
  const reduceMotion = useReducedMotion();

  const focus = useDesktop((s) => s.focus);
  const close = useDesktop((s) => s.close);
  const minimize = useDesktop((s) => s.minimize);
  const toggleMaximize = useDesktop((s) => s.toggleMaximize);
  const move = useDesktop((s) => s.move);
  const setBounds = useDesktop((s) => s.setBounds);

  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ pointerId: number; dx: number; dy: number } | null>(null);
  const resize = useRef<{
    pointerId: number;
    dir: ResizeDir;
    px: number;
    py: number;
    start: { x: number; y: number; width: number; height: number };
  } | null>(null);

  // Move focus into the window when it opens or is restored. An app can mark the control that
  // should take it (the Terminal's command line) with data-autofocus; with a mouse, that gets it.
  useEffect(() => {
    if (minimized) return;
    const target = ref.current?.querySelector<HTMLElement>("[data-autofocus]");
    const useTarget = target && window.matchMedia("(pointer: fine)").matches;
    (useTarget ? target : ref.current)?.focus({ preventScroll: true });
  }, [minimized]);

  function onTitlePointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (maximized || e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button")) return; // title-bar buttons never start a drag
    drag.current = { pointerId: e.pointerId, dx: e.clientX - x, dy: e.clientY - y };
    e.currentTarget.setPointerCapture(e.pointerId);
    e.preventDefault();
  }

  function onTitlePointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.pointerId !== e.pointerId) return;
    const next = clampWindowPosition(e.clientX - d.dx, e.clientY - d.dy, width);
    move(id, next.x, next.y);
  }

  function endDrag(e: ReactPointerEvent<HTMLDivElement>) {
    if (drag.current?.pointerId === e.pointerId) drag.current = null;
  }

  function onResizePointerDown(dir: ResizeDir, e: ReactPointerEvent<HTMLDivElement>) {
    if (maximized || e.button !== 0 || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    resize.current = {
      pointerId: e.pointerId,
      dir,
      px: e.clientX,
      py: e.clientY,
      start: { x, y, width: rect.width, height: rect.height },
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    // Keep the resize cursor everywhere and stop text selection while dragging an edge.
    document.documentElement.style.cursor = RESIZE_CURSOR[dir];
    document.documentElement.style.userSelect = "none";
    e.preventDefault();
    e.stopPropagation();
  }

  function onResizePointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    const r = resize.current;
    if (!r || r.pointerId !== e.pointerId) return;
    setBounds(id, resizeBounds(r.start, r.dir, e.clientX - r.px, e.clientY - r.py));
  }

  function endResize(e: ReactPointerEvent<HTMLDivElement>) {
    if (resize.current?.pointerId !== e.pointerId) return;
    resize.current = null;
    document.documentElement.style.cursor = "";
    document.documentElement.style.userSelect = "";
  }

  const frame = maximized
    ? { left: 0, top: 0, width: "100%", height: `calc(100% - ${TASKBAR_HEIGHT}px)` }
    : {
        left: x,
        top: y,
        width,
        ...(height === undefined
          ? {
              maxWidth: "calc(100vw - 24px)",
              // Fit the content, but never taller than the screen or past the taskbar (min 240px).
              maxHeight: `max(240px, min(calc(100vh - ${TASKBAR_HEIGHT + 24}px), calc(100vh - ${TASKBAR_HEIGHT + 12 + Math.max(0, y)}px)))`,
            }
          : // Resized by the user: keep that size.
            { height }),
      };

  const dur = reduceMotion ? 0 : 0.16;

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-label={meta.title}
      tabIndex={-1}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: dur, ease: "easeOut" }}
      onPointerDownCapture={() => focus(id)}
      onFocusCapture={() => focus(id)}
      style={{ ...frame, zIndex: z, display: minimized ? "none" : undefined }}
      className={`absolute flex flex-col border-2 border-ink bg-window-bg outline-none ${
        maximized ? "rounded-none" : "rounded-xl"
      } ${focused ? "shadow-window" : "shadow-window-idle"}`}
    >
      {/* Resize grips (desktop only, not when maximised) */}
      {!maximized &&
        RESIZE_HANDLES.map(({ dir, className }) => (
          <div
            key={dir}
            aria-hidden="true"
            data-resize={dir}
            onPointerDown={(e) => onResizePointerDown(dir, e)}
            onPointerMove={onResizePointerMove}
            onPointerUp={endResize}
            onPointerCancel={endResize}
            onLostPointerCapture={endResize}
            className={`absolute z-10 ${className}`}
            style={{ touchAction: "none" }}
          />
        ))}

      {/* Title bar */}
      <div
        onPointerDown={onTitlePointerDown}
        onPointerMove={onTitlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={(e) => {
          if (isMobile || (e.target as HTMLElement).closest("button")) return;
          toggleMaximize(id);
        }}
        className={`m-1 flex h-10 shrink-0 select-none items-center gap-2 rounded-md border-2 border-ink bg-titlebar pl-2 pr-1 ${
          maximized ? "" : "cursor-grab active:cursor-grabbing"
        } ${focused ? "" : "saturate-50"}`}
        style={{ touchAction: "none" }}
      >
        {isMobile ? (
          <button
            type="button"
            onClick={() => close(id)}
            aria-label={`Back: close ${meta.title}`}
            className="grid h-7 w-8 place-items-center rounded-md text-ink hover:bg-white/60"
          >
            <BackIcon />
          </button>
        ) : (
          <MonitorSmallIcon className="shrink-0 text-ink" />
        )}
        <h2 className="min-w-0 flex-1 truncate font-mono text-base font-bold text-ink">
          {meta.title}
        </h2>
        <div className="flex items-center gap-1">
          {!isMobile && (
            <>
              <TitleButton label={`Minimise ${meta.title}`} onClick={() => minimize(id)}>
                <MinimizeIcon />
              </TitleButton>
              <TitleButton
                label={`${win.maximized ? "Restore" : "Maximise"} ${meta.title}`}
                onClick={() => toggleMaximize(id)}
              >
                {win.maximized ? <RestoreIcon /> : <MaximizeIcon />}
              </TitleButton>
            </>
          )}
          <TitleButton label={`Close ${meta.title}`} onClick={() => close(id)} danger>
            <CloseIcon />
          </TitleButton>
        </div>
      </div>

      {/* Body */}
      <div className="min-h-0 flex-1 overflow-auto overscroll-contain">
        <WindowContext.Provider value={{ id, active: !minimized }}>
          {children}
        </WindowContext.Provider>
      </div>
    </motion.div>
  );
}

function TitleButton({
  label,
  onClick,
  danger,
  children,
}: {
  label: string;
  onClick: () => void;
  danger?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label.split(" ")[0]}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={onClick}
      className={`grid h-7 w-8 place-items-center rounded-md border-2 border-ink bg-white/70 text-ink ${
        danger ? "hover:bg-[#F8D9D2]" : "hover:bg-white"
      }`}
    >
      {children}
    </button>
  );
}
