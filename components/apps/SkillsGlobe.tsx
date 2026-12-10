"use client";

import { useEffect, useRef } from "react";
import { MOBILE_QUERY } from "@/lib/apps";
import { globeRepeats, globeSkills, type GlobeSkill } from "@/lib/content";

/*
 * Skills globe: logo tiles on a Fibonacci sphere, billboarded (always facing the viewer).
 * Horizontal drag rotates around Y with momentum; vertical drag tilts (±15°).
 * Idle float after ~1.5s: ±10px bob (6s), ~6°/s auto-spin, ±3° sway (8s), eased in.
 * One requestAnimationFrame loop, paused when the window is minimised or the globe is off-screen.
 */

const DEG = Math.PI / 180;
const DRAG_SENS = 0.35;
const FRICTION = 0.95;
const IDLE_DELAY = 1500;
const FLOAT_EASE_IN = 600;
const FLOAT_EASE_OUT = 250;
const AUTO_SPIN = 6;
const BOB = 10;
const BOB_PERIOD = 6000;
const SWAY = 3;
const SWAY_PERIOD = 8000;
const TILT_LIMIT = 15;
const KEY_STEP = 15;

type Tile = { el: HTMLDivElement; x: number; y: number; z: number; front?: boolean };

function fibonacciSphere(n: number) {
  const pts: { x: number; y: number; z: number }[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const phi = i * golden;
    pts.push({ x: Math.cos(phi) * r, y, z: Math.sin(phi) * r });
  }
  return pts;
}

function tileList(phone: boolean): GlobeSkill[] {
  if (phone) return globeSkills.slice(0, 24);
  const list = globeSkills.slice();
  globeRepeats.forEach((name, i) => {
    const s = globeSkills.find((g) => g.name === name);
    if (s) list.splice(3 + i * 5, 0, s);
  });
  return list;
}

function initials(name: string) {
  return name
    .replace(/[^A-Za-z0-9+#. ]/g, "")
    .split(/\s+/)
    .map((w) => w[0] ?? "")
    .join("")
    .slice(0, 3);
}

function makeTextFace(inner: HTMLElement, skill: GlobeSkill) {
  inner.textContent = "";
  const span = document.createElement("span");
  span.className = "globe-tile-text";
  span.textContent = skill.text ?? initials(skill.name);
  inner.appendChild(span);
}

export function SkillsGlobe({ active }: { active: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  const startRef = useRef<() => void>(() => {});
  const stopRef = useRef<() => void>(() => {});

  // Pause/resume with the window's minimised state.
  useEffect(() => {
    activeRef.current = active;
    if (active) startRef.current();
    else stopRef.current();
  }, [active]);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const phoneQuery = window.matchMedia(MOBILE_QUERY);
    let reduceMotion = reduceQuery.matches;

    let tiles: Tile[] = [];
    let radius = 180;
    let angleY = -20;
    let tiltX = 0;
    let velocity = 0;
    let keyPending = 0;
    let floatW = 0;
    let lastActive = performance.now();
    let dragging = false;
    let pointerId: number | null = null;
    let lastX = 0;
    let lastY = 0;
    let lastMoveT = 0;
    let visible = false;
    let rafId = 0;
    let lastFrame = 0;

    function measure() {
      const rect = root!.getBoundingClientRect();
      const tile = parseFloat(getComputedStyle(root!).getPropertyValue("--tile")) || 64;
      radius = Math.max(70, Math.min(rect.width, rect.height) / 2 - tile * 0.6);
    }

    function build() {
      stage!.textContent = "";
      const list = tileList(phoneQuery.matches);
      const pts = fibonacciSphere(list.length);
      tiles = list.map((skill, i) => {
        const el = document.createElement("div");
        el.className = "globe-tile";
        el.dataset.name = skill.name;
        const inner = document.createElement("div");
        inner.className = "globe-tile-inner";
        if (skill.bg) inner.style.setProperty("--tile-bg", skill.bg);
        if (skill.fg) inner.style.setProperty("--tile-fg", skill.fg);
        if (skill.src) {
          const img = document.createElement("img");
          img.src = skill.src;
          img.alt = "";
          img.width = 40;
          img.height = 40;
          img.decoding = "async";
          img.draggable = false;
          img.addEventListener("error", () => makeTextFace(inner, skill), { once: true });
          inner.appendChild(img);
        } else {
          makeTextFace(inner, skill);
        }
        el.appendChild(inner);
        stage!.appendChild(el);
        const p = pts[i]!;
        return { el, x: p.x, y: p.y, z: p.z };
      });
      measure();
      render(performance.now());
    }

    function render(now: number) {
      const bob = floatW * BOB * Math.sin((now / BOB_PERIOD) * Math.PI * 2);
      const sway = floatW * SWAY * Math.sin((now / SWAY_PERIOD) * Math.PI * 2);
      const ay = angleY * DEG;
      const ax = (tiltX + sway) * DEG;
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);

      for (const t of tiles) {
        const x1 = t.x * cosY + t.z * sinY;
        const z1 = -t.x * sinY + t.z * cosY;
        const y2 = t.y * cosX - z1 * sinX;
        const z2 = t.y * sinX + z1 * cosX;

        const depth = (z2 + 1) / 2;
        const scale = 0.55 + 0.45 * depth;
        const opacity = 0.25 + 0.75 * depth;
        const blur = depth > 0.6 ? 0 : ((0.6 - depth) / 0.6) * 2;
        const sat = 0.35 + 0.65 * depth;

        const s = t.el.style;
        s.transform = `translate3d(${(x1 * radius).toFixed(2)}px,${(y2 * radius + bob).toFixed(2)}px,0) scale(${scale.toFixed(3)})`;
        s.opacity = opacity.toFixed(3);
        s.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px) saturate(${sat.toFixed(2)})` : "none";
        s.zIndex = String(Math.round(depth * 1000));

        const front = depth > 0.72;
        if (front !== t.front) {
          t.front = front;
          t.el.classList.toggle("is-front", front);
        }
      }
    }

    function tick(now: number) {
      rafId = 0;
      const dt = lastFrame ? Math.min(now - lastFrame, 64) : 16.67;
      lastFrame = now;
      const frames = dt / 16.67;

      if (!dragging) {
        if (Math.abs(velocity) > 0.01 && !reduceMotion) {
          angleY += velocity * frames;
          velocity *= Math.pow(FRICTION, frames);
          lastActive = now;
        } else {
          velocity = 0;
        }
        if (Math.abs(keyPending) > 0.01) {
          const step = reduceMotion ? keyPending : keyPending * (1 - Math.pow(0.8, frames));
          angleY += step;
          keyPending -= step;
          lastActive = now;
        }
      }

      const idle =
        !dragging &&
        velocity === 0 &&
        Math.abs(keyPending) <= 0.01 &&
        now - lastActive > IDLE_DELAY;
      if (reduceMotion) floatW = 0;
      else if (idle) floatW = Math.min(1, floatW + dt / FLOAT_EASE_IN);
      else floatW = Math.max(0, floatW - dt / FLOAT_EASE_OUT);

      if (idle && floatW > 0) {
        const eased = floatW * floatW * (3 - 2 * floatW);
        angleY += AUTO_SPIN * (dt / 1000) * eased;
      }

      render(now);

      const animating = !reduceMotion || dragging || velocity !== 0 || Math.abs(keyPending) > 0.01;
      if (visible && activeRef.current && animating) rafId = requestAnimationFrame(tick);
    }

    function start() {
      if (!rafId && visible && activeRef.current) {
        lastFrame = 0;
        rafId = requestAnimationFrame(tick);
      }
    }
    function stop() {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    }
    startRef.current = () => {
      measure();
      start();
    };
    stopRef.current = stop;

    function onPointerDown(e: PointerEvent) {
      if (e.button !== 0) return;
      dragging = true;
      pointerId = e.pointerId;
      lastX = e.clientX;
      lastY = e.clientY;
      lastMoveT = performance.now();
      velocity = 0;
      keyPending = 0;
      root!.setPointerCapture(e.pointerId);
      root!.classList.add("is-dragging");
      start();
    }
    function onPointerMove(e: PointerEvent) {
      if (!dragging || e.pointerId !== pointerId) return;
      const now = performance.now();
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      const deltaDeg = dx * DRAG_SENS;
      angleY += deltaDeg;
      if (e.pointerType !== "touch") {
        tiltX = Math.max(-TILT_LIMIT, Math.min(TILT_LIMIT, tiltX - dy * DRAG_SENS * 0.5));
      }
      const dt = Math.max(1, now - lastMoveT);
      lastMoveT = now;
      velocity = velocity * 0.6 + (deltaDeg / dt) * 16.67 * 0.4;
      lastActive = now;
    }
    function endDrag(e: PointerEvent) {
      if (!dragging || e.pointerId !== pointerId) return;
      dragging = false;
      root!.classList.remove("is-dragging");
      try {
        root!.releasePointerCapture(e.pointerId);
      } catch {
        /* already released */
      }
      pointerId = null;
      if (performance.now() - lastMoveT > 80 || reduceMotion) velocity = 0;
      lastActive = performance.now();
      start();
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      keyPending += e.key === "ArrowRight" ? KEY_STEP : -KEY_STEP;
      velocity = 0;
      lastActive = performance.now();
      start();
    }

    root.addEventListener("pointerdown", onPointerDown);
    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerup", endDrag);
    root.addEventListener("pointercancel", endDrag);
    root.addEventListener("lostpointercapture", endDrag);
    root.addEventListener("keydown", onKeyDown);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible) start();
        else stop();
      },
      { rootMargin: "60px" },
    );
    io.observe(root);

    const ro = new ResizeObserver(() => {
      measure();
      render(performance.now());
    });
    ro.observe(root);

    const onPhoneChange = () => build();
    const onReduceChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      velocity = 0;
      start();
    };
    phoneQuery.addEventListener("change", onPhoneChange);
    reduceQuery.addEventListener("change", onReduceChange);

    build();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      phoneQuery.removeEventListener("change", onPhoneChange);
      reduceQuery.removeEventListener("change", onReduceChange);
      root.removeEventListener("pointerdown", onPointerDown);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerup", endDrag);
      root.removeEventListener("pointercancel", endDrag);
      root.removeEventListener("lostpointercapture", endDrag);
      root.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const names = globeSkills.map((s) => s.name);

  return (
    <>
      <div
        ref={rootRef}
        className="globe"
        role="img"
        tabIndex={0}
        aria-label={`Rotating globe of skills: ${names.join(", ")}. Use the left and right arrow keys to rotate.`}
      >
        <div ref={stageRef} className="globe-stage" aria-hidden="true" />
      </div>
      <ul className="sr-only">
        {names.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </>
  );
}
