"use client";

import { useEffect, useState } from "react";

const timeFmt = new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit" });
const dateFmt = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
});

/** Live clock, updated every 30s. Rendered after mount to avoid a server/client time mismatch. */
export function Clock({ compact = false }: { compact?: boolean }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <div className="flex min-w-[64px] flex-col items-end px-2 font-mono leading-tight text-taskbar-text">
      <time className="text-sm" dateTime={now?.toISOString()}>
        {now ? timeFmt.format(now) : " "}
      </time>
      {!compact && (
        <span className="text-xs text-taskbar-text/70">{now ? dateFmt.format(now) : " "}</span>
      )}
    </div>
  );
}
