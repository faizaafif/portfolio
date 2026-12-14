"use client";

import { useEffect, useRef, useState } from "react";
import { APPS, type AppId } from "@/lib/apps";
import { cpStats, profile, projectFolders } from "@/lib/content";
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
  education: { app: "education", label: "Education" },
  skills: { app: "skills", label: "Skills.app" },
  about: { app: "about", label: "About.txt" },
  resume: { app: "resume", label: "Resume.pdf" },
  contact: { app: "contact", label: "Contact.app" },
  play: { app: "play", label: "Play.exe" },
  recruiter: { app: "recruiter", label: "Recruiter mode" },
};

/** One command per project folder (e.g. `ugao`), opening its README. */
const PROJECT_COMMANDS: Record<string, { app: AppId; label: string }> = Object.fromEntries(
  projectFolders.map((f) => [f.name, { app: f.opens, label: APPS[f.opens].title }]),
);

/** Commands that print a profile link and open it in a new tab. */
const LINKS: Record<string, string> = {
  leetcode: cpStats.profileUrl,
  github: profile.github.url,
  linkedin: profile.linkedin.url,
};

/** What `help` lists, in a grid. Project names (ugao, smart_desk, ...) and `open <name>` also work, unlisted. */
const HELP = [
  "projects",
  "education",
  "skills",
  "about",
  "resume",
  "contact",
  "play",
  "recruiter",
  "stats",
  "leetcode",
  "github",
  "linkedin",
  "whoami",
  "ls",
  "clear",
];
const HELP_COLUMNS = 4;

function helpLines(): Line[] {
  const rows: string[] = [];
  for (let i = 0; i < HELP.length; i += HELP_COLUMNS) {
    const row = HELP.slice(i, i + HELP_COLUMNS).map((name) => name.padEnd(11));
    rows.push(`  ${row.join("").trimEnd()}`);
  }
  return ["commands:", ...rows].map((text) => ({ kind: "out", text }));
}

export default function Terminal() {
  const open = useDesktop((s) => s.open);
  const close = useDesktop((s) => s.close);
  const [lines, setLines] = useState<Line[]>(statsLines);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  // Ready to type as soon as the Terminal opens (with a mouse; on touch screens a tap opens the
  // keyboard, so it isn't forced up). The window effect does the same when it is restored.
  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [lines]);

  function run(raw: string) {
    // "open ugao" and "cd ugao" work the same as "ugao".
    const cmd = raw
      .trim()
      .toLowerCase()
      .replace(/^(open|cd)\s+/, "")
      .replace(/\/$/, "");
    const echo: Line = { kind: "cmd", text: raw };
    if (cmd === "") return setLines((l) => [...l, echo]);
    if (cmd === "clear") return setLines([]);
    // Unlisted: `exit` logs out and closes the Terminal, as a real shell would.
    if (cmd === "exit" || cmd === "logout") {
      setLines((l) => [...l, echo, { kind: "out", text: "logout" }]);
      window.setTimeout(() => close("terminal"), 350);
      return;
    }

    let out: Line[];
    if (cmd === "help") {
      out = helpLines();
    } else if (["stats", "cp_stats.txt", "cat cp_stats.txt"].includes(cmd)) {
      out = statsLines().slice(1, -2);
    } else if (cmd === "whoami") {
      out = [{ kind: "out", text: `${profile.name}: ${profile.role}` }];
    } else if (cmd === "ls") {
      out = [{ kind: "out", text: "cp_stats.txt" }];
    } else if (LINKS[cmd]) {
      const url = LINKS[cmd];
      out = [{ kind: "out", text: url }];
      window.open(url, "_blank", "noopener,noreferrer");
    } else if (OPENERS[cmd] || PROJECT_COMMANDS[cmd]) {
      const o = (OPENERS[cmd] ?? PROJECT_COMMANDS[cmd])!;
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
            data-autofocus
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
