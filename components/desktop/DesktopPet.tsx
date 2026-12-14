"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { TASKBAR_HEIGHT } from "@/lib/apps";
import { petMessages } from "@/lib/content";
import { useIsMobile, usePrefersReducedMotion } from "@/lib/hooks";
import { useDesktop } from "@/lib/windowStore";
import { PET_COLUMNS, PET_ROWS, PetSprite } from "./PetSprite";

const SCALE = 3; // screen px per sprite pixel
const PET_WIDTH = PET_COLUMNS * SCALE;
const SPEED = 36; // px per second
const EDGE = 16;

const SHOW_FOR_MS = 14_000;

type Message = { text: string; link?: { href: string; label: string } };
type Kind = "water" | "facts" | "jokes" | "news" | "info";
const KINDS: Kind[] = ["facts", "jokes", "news", "water", "info"];

function shuffle<T>(items: readonly T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

const rand = (min: number, max: number) => min + Math.random() * (max - min);

/** Hands out messages by kind in turn, never repeating one until the whole list has been seen. */
function createDecks() {
  const decks: Partial<Record<Exclude<Kind, "news">, string[]>> = {};
  let kinds: Kind[] = [];
  let storyIds: number[] | null = null;

  function draw(kind: Exclude<Kind, "news">): Message {
    if (!decks[kind]?.length) decks[kind] = shuffle(petMessages[kind]);
    return { text: decks[kind]!.pop()! };
  }

  /** A top Hacker News story; null if it can't be reached (offline, blocked, slow). */
  async function news(): Promise<Message | null> {
    const get = async (url: string) => {
      const ctrl = new AbortController();
      const t = window.setTimeout(() => ctrl.abort(), 4000);
      try {
        const res = await fetch(url, { signal: ctrl.signal });
        return res.ok ? await res.json() : null;
      } finally {
        window.clearTimeout(t);
      }
    };
    try {
      if (!storyIds?.length) {
        const ids = await get("https://hacker-news.firebaseio.com/v0/topstories.json");
        storyIds = Array.isArray(ids) ? shuffle(ids.slice(0, 30)) : [];
      }
      const id = storyIds.pop();
      if (!id) return null;
      const item = await get(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
      if (!item?.title) return null;
      const href = item.url ?? `https://news.ycombinator.com/item?id=${id}`;
      return { text: `${petMessages.newsPrefix} ${item.title}`, link: { href, label: "Read" } };
    } catch {
      return null;
    }
  }

  return async function next(): Promise<Message> {
    if (!kinds.length) kinds = shuffle(KINDS);
    const kind = kinds.pop()!;
    if (kind === "news") return (await news()) ?? draw("facts");
    return draw(kind);
  };
}

/**
 * A small pixel cat that wanders along the bottom of the desktop, behind any open windows. Click
 * it and it says something in a speech bubble: a water reminder, a fun fact, a joke, a Hacker News
 * headline or a tip. Not shown on phones or in Recruiter mode.
 */
export function DesktopPet() {
  const isMobile = useIsMobile();
  const recruiterOpen = useDesktop((s) =>
    s.windows.some((w) => w.id === "recruiter" && !w.minimized),
  );
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted || isMobile || recruiterOpen) return null;
  return <Pet />;
}

function Pet() {
  const reducedMotion = usePrefersReducedMotion();
  const petRef = useRef<HTMLDivElement>(null);
  const [x, setX] = useState(() => window.innerWidth * 0.62);
  const [walkMs, setWalkMs] = useState(0);
  const [facing, setFacing] = useState<1 | -1>(-1);
  const [message, setMessage] = useState<Message | null>(null);
  const [rests, setRests] = useState(0);
  /** Pointer on the cat (or keyboard focus): show the "click me" label. */
  const [hint, setHint] = useState(false);
  const [nextDecks] = useState(createDecks);
  const hovering = useRef(false);
  const request = useRef(0);

  const bounds = useCallback(() => {
    const icons = document.querySelector('nav[aria-label="Desktop"] ul');
    const min = (icons?.getBoundingClientRect().right ?? 0) + EDGE;
    const max = window.innerWidth - PET_WIDTH - EDGE;
    return { min: Math.min(min, max), max };
  }, []);

  /* ---------- Walking: stroll to a random spot, sit a while, repeat. Sits still for a message. ---------- */

  const walking = walkMs > 0;
  useEffect(() => {
    if (reducedMotion || message || hint) {
      // Stop where it is (talking, or the pointer is on it): freeze the position mid-stride.
      if (walking && petRef.current) {
        setX(petRef.current.getBoundingClientRect().left);
        setWalkMs(0);
      }
      return;
    }
    if (walking) {
      const t = window.setTimeout(() => setWalkMs(0), walkMs);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(
      () => {
        const { min, max } = bounds();
        const target = rand(min, max);
        const distance = Math.abs(target - x);
        if (distance < 40) return setRests((n) => n + 1); // too short a stroll: sit on a bit longer
        setFacing(target > x ? 1 : -1);
        setWalkMs((distance / SPEED) * 1000);
        setX(target);
      },
      rand(3000, 9000),
    );
    return () => window.clearTimeout(t);
  }, [reducedMotion, message, hint, walking, walkMs, x, rests, bounds]);

  // Keep it on screen when the window changes size.
  useEffect(() => {
    const onResize = () => {
      const { min, max } = bounds();
      setWalkMs(0);
      setX((v) => Math.min(Math.max(v, min), max));
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [bounds]);

  /* ---------- Messages: only when the cat is clicked, shown for a short while. ---------- */

  const say = useCallback(async () => {
    const id = ++request.current;
    const m = await nextDecks();
    if (id === request.current) setMessage(m);
  }, [nextDecks]);

  // Hide the bubble after a while (not while the pointer is on it).
  useEffect(() => {
    if (!message) return;
    const t = window.setInterval(() => {
      if (!hovering.current) setMessage(null);
    }, SHOW_FOR_MS);
    return () => window.clearInterval(t);
  }, [message]);

  // Opening or focusing a window puts the cat out of sight, so its message goes too.
  const topZ = useDesktop((s) => s.topZ);
  useEffect(() => setMessage(null), [topZ]);

  const onRight = x > window.innerWidth / 2;

  return (
    <>
      <div
        ref={petRef}
        className="pet fixed left-0 z-[5]"
        style={{
          bottom: TASKBAR_HEIGHT,
          transform: `translateX(${x}px)`,
          transition: walking ? `transform ${walkMs}ms linear` : "none",
        }}
      >
        <button
          type="button"
          onClick={() => void say()}
          aria-label={`${petMessages.name}, the desktop cat. Click for a message.`}
          onPointerEnter={() => setHint(true)}
          onPointerLeave={() => setHint(false)}
          onFocus={(e) => setHint(e.currentTarget.matches(":focus-visible"))}
          onBlur={() => setHint(false)}
          className={`block rounded ${walking ? "pet-walk" : ""}`}
          style={{ transform: `scaleX(${facing})` }}
        >
          <PetSprite scale={SCALE} />
        </button>
      </div>

      {/* Hover label above the cat; like the bubble, it sits on top of windows. */}
      {hint && !message && (
        <span
          aria-hidden="true"
          style={{
            bottom: TASKBAR_HEIGHT + PET_ROWS * SCALE + 6,
            left: x + PET_WIDTH / 2,
          }}
          className="pet-hint pointer-events-none fixed z-[8900] -translate-x-1/2 whitespace-nowrap rounded border-2 border-ink bg-paper px-2 py-0.5 font-mono text-xs text-ink shadow-hard"
        >
          {petMessages.name} : click me
        </span>
      )}

      {/* The cat stays behind windows, but the bubble it shows when clicked sits on top, like a
          tooltip, so a window never cuts it off. */}
      {message && (
        <div
          key={message.text}
          onPointerEnter={() => (hovering.current = true)}
          onPointerLeave={() => (hovering.current = false)}
          style={{
            bottom: TASKBAR_HEIGHT + PET_ROWS * SCALE + 10,
            ...(onRight ? { right: window.innerWidth - x - PET_WIDTH } : { left: x }),
          }}
          className="pet-bubble fixed z-[8900] w-max max-w-[260px] rounded-lg border-2 border-ink bg-paper py-2 pl-3 pr-7 font-mono text-xs leading-relaxed text-ink shadow-hard"
        >
          <p>
            {message.text}
            {message.link && (
              <>
                {" "}
                <a
                  href={message.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-purple underline underline-offset-2"
                >
                  {message.link.label} ↗
                </a>
              </>
            )}
          </p>
          <button
            type="button"
            onClick={() => setMessage(null)}
            aria-label="Dismiss message"
            className="absolute right-1 top-1 grid h-5 w-5 place-items-center rounded text-ink/60 hover:bg-ink/10 hover:text-ink"
          >
            ×
          </button>
          <span
            aria-hidden="true"
            className={`absolute -bottom-[7px] h-3 w-3 rotate-45 border-b-2 border-r-2 border-ink bg-paper ${
              onRight ? "right-6" : "left-6"
            }`}
          />
        </div>
      )}
    </>
  );
}
