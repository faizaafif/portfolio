/* Skills globe (spec §4.3)
   A Fibonacci sphere of billboarded logo tiles. Drag to rotate with momentum;
   floats with a slow auto-spin when idle. Plain JS + CSS transforms. */
(function () {
  "use strict";

  const globe = document.getElementById("globe");
  const stage = document.getElementById("globe-stage");
  const srList = document.getElementById("skills-list");
  if (!globe || !stage) return;

  /* ---------- Skills ---------- */
  // Ordered by importance: the first 24 are shown on phones.
  // Only skills confirmed by Faiza (spec §4.3 plus the confirmed "[To confirm]" items).
  const DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";
  const SI = "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/";

  const SKILLS = [
    { name: "Python", src: DEV + "python/python-original.svg" },
    { name: "C++", src: DEV + "cplusplus/cplusplus-original.svg" },
    { name: "Java", src: DEV + "java/java-original.svg" },
    { name: "PyTorch", src: DEV + "pytorch/pytorch-original.svg" },
    { name: "TypeScript", src: DEV + "typescript/typescript-original.svg" },
    { name: "JavaScript", src: DEV + "javascript/javascript-original.svg" },
    { name: "React", src: DEV + "react/react-original.svg", bg: "#20232A" },
    { name: "TensorFlow", src: DEV + "tensorflow/tensorflow-original.svg" },
    { name: "OpenCV", src: DEV + "opencv/opencv-original.svg" },
    { name: "FastAPI", src: DEV + "fastapi/fastapi-original.svg" },
    { name: "Azure OpenAI / OpenAI", text: "AI", bg: "#0B0D0C", fg: "#ECEEE9" },
    { name: "Docker", src: DEV + "docker/docker-original.svg" },
    { name: "AWS", src: DEV + "amazonwebservices/amazonwebservices-original.svg" },
    { name: "Angular", src: DEV + "angularjs/angularjs-original.svg" },
    { name: "Next.js", src: DEV + "nextjs/nextjs-original.svg" },
    { name: "Node.js", src: DEV + "nodejs/nodejs-original.svg" },
    { name: "scikit-learn", src: DEV + "scikitlearn/scikitlearn-original.svg" },
    { name: "PostgreSQL", src: DEV + "postgresql/postgresql-original.svg" },
    { name: "MongoDB", src: DEV + "mongodb/mongodb-original.svg" },
    { name: "Git", src: DEV + "git/git-original.svg" },
    { name: "GitHub", src: DEV + "github/github-original.svg" },
    { name: "Linux", src: DEV + "linux/linux-original.svg" },
    { name: "Express", src: DEV + "express/express-original.svg" },
    { name: "Nx", src: SI + "nx.svg" },
    // ---- phone cut-off (24) ----
    { name: "Tailwind CSS", src: DEV + "tailwindcss/tailwindcss-original.svg" },
    { name: "Figma", src: DEV + "figma/figma-original.svg" },
    { name: "Prisma", src: DEV + "prisma/prisma-original.svg" },
    { name: "Supabase", src: DEV + "supabase/supabase-original.svg" },
    { name: "Tesseract OCR", text: "OCR", bg: "#C8F560", fg: "#0B0D0C" },
    { name: "SQLite", src: DEV + "sqlite/sqlite-original.svg" },
    { name: "Streamlit", src: DEV + "streamlit/streamlit-original.svg" },
    { name: "Ollama", src: SI + "ollama.svg" },
    { name: "Maven", src: DEV + "maven/maven-original.svg" },
    { name: "HTML5", src: DEV + "html5/html5-original.svg" },
    { name: "CSS3", src: DEV + "css3/css3-original.svg" },
  ];

  // Core skills repeated so the desktop sphere looks full (spec: 30–45 tiles, no invented skills).
  // 35 skills + 6 repeats = 41 tiles on desktop.
  const REPEATS = ["Python", "C++", "React", "PyTorch", "Java", "TypeScript"];

  /* ---------- Settings ---------- */
  const DEG = Math.PI / 180;
  const DRAG_SENS = 0.35;        // deg per px
  const FRICTION = 0.95;         // per 60fps frame
  const IDLE_DELAY = 1500;       // ms after momentum dies
  const FLOAT_EASE_IN = 600;     // ms
  const FLOAT_EASE_OUT = 250;    // ms
  const AUTO_SPIN = 6;           // deg / s
  const BOB = 10;                // px
  const BOB_PERIOD = 6000;       // ms
  const SWAY = 3;                // deg
  const SWAY_PERIOD = 8000;      // ms
  const TILT_LIMIT = 15;         // deg
  const KEY_STEP = 15;           // deg

  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const phoneQuery = window.matchMedia("(max-width: 767px)");
  let reduceMotion = reduceMotionQuery.matches;

  /* ---------- State ---------- */
  let tiles = [];          // { el, x, y, z }
  let radius = 240;
  let angleY = -20;        // deg
  let tiltX = 0;           // deg, from vertical drag
  let velocity = 0;        // deg per 60fps frame
  let keyPending = 0;      // deg still to apply from arrow keys
  let floatW = 0;          // 0..1 float blend
  let lastActive = performance.now();
  let dragging = false;
  let pointerId = null;
  let lastX = 0, lastY = 0, lastMoveT = 0;
  let visible = false;
  let rafId = 0;
  let lastFrame = 0;

  /* ---------- Build ---------- */

  function fibonacciSphere(n) {
    const pts = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const phi = i * golden;
      pts.push({ x: Math.cos(phi) * r, y: y, z: Math.sin(phi) * r });
    }
    return pts;
  }

  function tileList() {
    if (phoneQuery.matches) return SKILLS.slice(0, 24);
    const extra = REPEATS.map(function (n) { return SKILLS.find(function (s) { return s.name === n; }); });
    // Interleave repeats so duplicates don't sit next to their originals.
    const list = SKILLS.slice();
    extra.forEach(function (s, i) { list.splice(3 + i * 4, 0, s); });
    return list;
  }

  function makeTextFace(inner, skill) {
    inner.textContent = "";
    const span = document.createElement("span");
    span.className = "tile-text";
    span.textContent = skill.text || initials(skill.name);
    inner.appendChild(span);
  }

  function initials(name) {
    return name.replace(/[^A-Za-z0-9+#. ]/g, "").split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 3);
  }

  function build() {
    stage.textContent = "";
    const list = tileList();
    const pts = fibonacciSphere(list.length);

    tiles = list.map(function (skill, i) {
      const el = document.createElement("div");
      el.className = "tile";
      el.dataset.name = skill.name;

      const inner = document.createElement("div");
      inner.className = "tile-inner";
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
        img.addEventListener("error", function () { makeTextFace(inner, skill); }, { once: true });
        inner.appendChild(img);
      } else {
        makeTextFace(inner, skill);
      }

      el.appendChild(inner);
      stage.appendChild(el);
      return { el: el, x: pts[i].x, y: pts[i].y, z: pts[i].z };
    });

    measure();
    render(performance.now());
  }

  function fillA11y() {
    const names = SKILLS.map(function (s) { return s.name; });
    globe.setAttribute("aria-label", "Rotating globe of skills: " + names.join(", ") + ". Use left and right arrow keys to rotate.");
    srList.textContent = "";
    names.forEach(function (n) {
      const li = document.createElement("li");
      li.textContent = n;
      srList.appendChild(li);
    });
  }

  function measure() {
    const rect = globe.getBoundingClientRect();
    const tile = parseFloat(getComputedStyle(globe).getPropertyValue("--tile")) || 64;
    // Sphere diameter ≈ 520px in a 560px box on desktop; leave room for the tile itself.
    radius = Math.max(80, Math.min(rect.width, rect.height) / 2 - tile * 0.6);
  }

  /* ---------- Render ---------- */

  function render(now) {
    const bob = floatW * BOB * Math.sin((now / BOB_PERIOD) * Math.PI * 2);
    const sway = floatW * SWAY * Math.sin((now / SWAY_PERIOD) * Math.PI * 2);

    const ay = angleY * DEG;
    const ax = (tiltX + sway) * DEG;
    const cosY = Math.cos(ay), sinY = Math.sin(ay);
    const cosX = Math.cos(ax), sinX = Math.sin(ax);

    for (let i = 0; i < tiles.length; i++) {
      const t = tiles[i];
      // Rotate around Y (horizontal drag), then X (tilt).
      const x1 = t.x * cosY + t.z * sinY;
      const z1 = -t.x * sinY + t.z * cosY;
      const y2 = t.y * cosX - z1 * sinX;
      const z2 = t.y * sinX + z1 * cosX;

      const depth = (z2 + 1) / 2; // 0 = back, 1 = front
      const scale = 0.55 + 0.45 * depth;
      const opacity = 0.25 + 0.75 * depth;
      const blur = depth > 0.6 ? 0 : ((0.6 - depth) / 0.6) * 2;
      const sat = 0.35 + 0.65 * depth;

      const el = t.el;
      el.style.transform = "translate3d(" + (x1 * radius).toFixed(2) + "px," + (y2 * radius + bob).toFixed(2) + "px,0) scale(" + scale.toFixed(3) + ")";
      el.style.opacity = opacity.toFixed(3);
      el.style.filter = blur > 0.05 ? "blur(" + blur.toFixed(2) + "px) saturate(" + sat.toFixed(2) + ")" : "none";
      el.style.zIndex = String(Math.round(depth * 1000));

      const front = depth > 0.72;
      if (front !== t.front) {
        t.front = front;
        el.classList.toggle("is-front", front);
      }
    }
  }

  function tick(now) {
    rafId = 0;
    const dt = lastFrame ? Math.min(now - lastFrame, 64) : 16.67;
    lastFrame = now;
    const frames = dt / 16.67;

    if (!dragging) {
      // Momentum
      if (Math.abs(velocity) > 0.01 && !reduceMotion) {
        angleY += velocity * frames;
        velocity *= Math.pow(FRICTION, frames);
        lastActive = now;
      } else {
        velocity = 0;
      }

      // Keyboard easing
      if (Math.abs(keyPending) > 0.01) {
        const step = reduceMotion ? keyPending : keyPending * (1 - Math.pow(0.8, frames));
        angleY += step;
        keyPending -= step;
        lastActive = now;
      }
    }

    // Float state: eases in after idle, eases out quickly on grab.
    const idle = !dragging && velocity === 0 && Math.abs(keyPending) <= 0.01 && now - lastActive > IDLE_DELAY;
    if (reduceMotion) {
      floatW = 0;
    } else if (idle) {
      floatW = Math.min(1, floatW + dt / FLOAT_EASE_IN);
    } else {
      floatW = Math.max(0, floatW - dt / FLOAT_EASE_OUT);
    }

    // Auto-spin only in the idle float state (it stops the moment a drag starts).
    if (idle && floatW > 0) {
      const eased = floatW * floatW * (3 - 2 * floatW);
      angleY += AUTO_SPIN * (dt / 1000) * eased;
    }

    render(now);

    const animating = !reduceMotion || dragging || velocity !== 0 || Math.abs(keyPending) > 0.01;
    if (visible && animating) rafId = requestAnimationFrame(tick);
  }

  function start() {
    if (!rafId && visible) {
      lastFrame = 0;
      rafId = requestAnimationFrame(tick);
    }
  }

  function stop() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  }

  /* ---------- Pointer interaction ---------- */

  globe.addEventListener("pointerdown", function (e) {
    if (e.button !== undefined && e.button !== 0) return;
    dragging = true;
    pointerId = e.pointerId;
    lastX = e.clientX;
    lastY = e.clientY;
    lastMoveT = performance.now();
    velocity = 0;
    keyPending = 0;
    globe.setPointerCapture(pointerId);
    globe.classList.add("is-dragging");
    start();
  });

  globe.addEventListener("pointermove", function (e) {
    if (!dragging || e.pointerId !== pointerId) return;
    const now = performance.now();
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;

    const deltaDeg = dx * DRAG_SENS;
    angleY += deltaDeg;
    // Vertical drag tilts slightly (mouse/pen only; on touch vertical swipes scroll the page).
    if (e.pointerType !== "touch") {
      tiltX = Math.max(-TILT_LIMIT, Math.min(TILT_LIMIT, tiltX - dy * DRAG_SENS * 0.5));
    }

    const dt = Math.max(1, now - lastMoveT);
    lastMoveT = now;
    const instant = (deltaDeg / dt) * 16.67;
    velocity = velocity * 0.6 + instant * 0.4;
    lastActive = now;
  });

  function endDrag(e) {
    if (!dragging || (e && e.pointerId !== pointerId)) return;
    dragging = false;
    globe.classList.remove("is-dragging");
    try { globe.releasePointerCapture(pointerId); } catch (_) { /* already released */ }
    pointerId = null;
    // If the pointer paused before release, don't fling.
    if (performance.now() - lastMoveT > 80 || reduceMotion) velocity = 0;
    lastActive = performance.now();
    start();
  }

  globe.addEventListener("pointerup", endDrag);
  globe.addEventListener("pointercancel", endDrag);
  globe.addEventListener("lostpointercapture", endDrag);

  /* ---------- Keyboard ---------- */

  globe.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      keyPending += e.key === "ArrowRight" ? KEY_STEP : -KEY_STEP;
      velocity = 0;
      lastActive = performance.now();
      start();
    }
  });

  /* ---------- Lifecycle ---------- */

  const io = new IntersectionObserver(function (entries) {
    visible = entries[0].isIntersecting;
    if (visible) start(); else stop();
  }, { rootMargin: "100px" });
  io.observe(globe);

  let lastPhone = phoneQuery.matches;
  window.addEventListener("resize", function () {
    if (phoneQuery.matches !== lastPhone) {
      lastPhone = phoneQuery.matches;
      build();
    } else {
      measure();
      render(performance.now());
    }
  });

  reduceMotionQuery.addEventListener("change", function (e) {
    reduceMotion = e.matches;
    velocity = 0;
    start();
  });

  // The globe is hidden in recruiter mode; re-measure when it comes back.
  document.addEventListener("recruitermode", function (e) {
    if (!e.detail.on) requestAnimationFrame(function () { measure(); render(performance.now()); });
  });

  fillA11y();
  build();
})();
