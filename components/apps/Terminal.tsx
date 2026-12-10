"use client";

import { useEffect, useRef, useState } from "react";
import type { AppId } from "@/lib/apps";
import { cpStats, profile } from "@/lib/content";
import { useDesktop } from "@/lib/windowStore";

type Line = { kind: "cmd" | "out" | "err"; text: string };

const PROMPT = "faiza@desktop";

function statsLines(): Line[] {
  const pad = 18;
  return [
    { kind: "cmd", text: cpStats.command },
    ...cpStats.rows.map((r) => ({
      kind: "out" as const,
      text: `${r.key} ${".".repeat(Math.max(2, pad - r.key.length))} ${r.value}`,
    })),
    { kind: "out", text: "" },
    { kind: "out", text: "type 'help' to see what else I can do" },
  ];
}

const OPENERS: Record<string, { app: AppId; label: string }> = {
  projects: { app: "projects", label: "Projects" },
  skills: { app: "skills", label: "Skills.app" },
  about: { app: "about", label: "About.txt" },
  resume: { app: "resume", label: "Resume.pdf" },
  contact: { app: "contact", label: "Contact.app" },
  play: { app: "play", label: "Play.exe" },
  recruiter: { app: "recruiter", label: "Recruiter mode" },
};

export default function Terminal() {
  const open = useDesktop((s) => s.open);
  const [lines, setLines] = useState<Line[]>(statsLines);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [lines]);

  function run(raw: string) {
    const cmd = raw.trim().toLowerCase();
    const echo: Line = { kind: "cmd", text: raw };
    if (cmd === "") return setLines((l) => [...l, echo]);
    if (cmd === "clear") return setLines([]);

    let out: Line[];
    if (cmd === "help") {
      out = [
        "commands:",
        "  projects  skills  about  resume  contact  play  recruiter",
        "  stats     show cp_stats.txt again",
        "  leetcode  my LeetCode profile",
        "  whoami    ls    clear",
      ].map((text) => ({ kind: "out", text }));
    } else if (cmd === "stats" || cmd === "cat cp_stats.txt") {
      out = statsLines().slice(1, -2);
    } else if (cmd === "whoami") {
      out = [{ kind: "out", text: `${profile.name}: ${profile.role}` }];
    } else if (cmd === "ls") {
      out = [{ kind: "out", text: "cp_stats.txt  solutions/" }];
    } else if (cmd === "leetcode") {
      out = [{ kind: "out", text: cpStats.profileUrl }];
      window.open(cpStats.profileUrl, "_blank", "noopener,noreferrer");
    } else if (OPENERS[cmd]) {
      const o = OPENERS[cmd];
      out = [{ kind: "out", text: `opening ${o.label}…` }];
      window.setTimeout(() => open(o.app), 120);
    } else {
      out = [{ kind: "err", text: `command not found: ${cmd}. Try 'help'.` }];
    }
    setLines((l) => [...l, echo, ...out]);
  }

  return (
    <div
      className="min-h-full bg-terminal-bg p-4 font-mono text-sm leading-[1.8] text-[#E7E3F3] sm:p-5"
      onClick={() => inputRef.current?.focus()}
    >
      <div aria-live="polite">
        {lines.map((l, i) =>
          l.kind === "cmd" ? (
            <p key={i} className="whitespace-pre-wrap break-words">
              <span className="text-terminal-green">{PROMPT}</span>
              <span className="text-[#8C88A8]">:~$ </span>
              {l.text}
            </p>
          ) : (
            <p
              key={i}
              className={`whitespace-pre-wrap break-words ${l.kind === "err" ? "text-[#FF9C8A]" : ""}`}
            >
              {l.text || " "}
            </p>
          ),
        )}
      </div>

      <form
        className="relative rounded focus-within:outline-dashed focus-within:outline-1 focus-within:outline-offset-2 focus-within:outline-terminal-green/60"
        onSubmit={(e) => {
          e.preventDefault();
          run(value);
          setValue("");
        }}
      >
        <label className="block whitespace-pre-wrap break-words">
          <span className="text-terminal-green">{PROMPT}</span>
          <span className="text-[#8C88A8]">:~$ </span>
          <span aria-hidden="true">{value}</span>
          <span
            aria-hidden="true"
            className={`term-cursor text-terminal-green ${focused ? "" : "opacity-60"}`}
          >
            ▌
          </span>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            aria-label="Terminal command. Type help for a list of commands."
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="absolute inset-0 h-full w-full cursor-text bg-transparent text-transparent caret-transparent outline-none"
          />
        </label>
      </form>
      <div ref={endRef} />
    </div>
  );
}
