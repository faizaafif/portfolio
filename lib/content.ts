/**
 * ALL copy and data for the site lives here, so it can be updated in one place.
 *
 * Text conventions (rendered by components/ui/Rich.tsx):
 *   **bold**        → emphasised text
 *   [placeholder]   → real data still to be filled in (hidden unless SHOW_PLACEHOLDERS is true)
 *
 * Facts come from Faiza's resume (public/resume.pdf). Don't add numbers that aren't there.
 */

/**
 * Placeholders ([timeline], [ms], [live demo URL], the "[Faiza: …]" notes)
 * are hidden on the live site: a fact, line, card or whole case-study section that is only a
 * placeholder isn't shown. Set this to true to see them all again while filling them in.
 */
export const SHOW_PLACEHOLDERS = false;

export const profile = {
  name: "Faiza",
  monogram: "F",
  role: "AI/ML software engineer",
  tagline: "I build AI people actually use",
  email: "faizaa.tech@gmail.com",
  github: { handle: "faizaafif", url: "https://github.com/faizaafif" },
  linkedin: {
    handle: "faiza-063119288",
    url: "https://www.linkedin.com/in/faiza-063119288/",
  },
  leetcode: { handle: "faizaa_", url: "https://leetcode.com/u/faizaa_/" },
  resumeUrl: "/resume.pdf",
  resumeFileName: "Faiza_Resume.pdf",
  location: "Pune, India",
  education: "Final-year B.Tech CSE, MIT World Peace University, Pune",
  graduation: "Graduating June 2027",
  availability: "Open to SDE and ML roles",
  domain: "[domain]",
} as const;

export const seo = {
  title: "Faiza — AI/ML Software Engineer",
  description:
    "Faiza: final-year CSE at MIT-WPU, Pune. AI/ML-focused software engineer who built AI features for BMC Helix Smart Desk and Ugao, a crop disease detector that explains its own decisions. Open to SDE and ML roles, 2027.",
} as const;

/* ------------------------------------------------------------------ */
/* Welcome.exe                                                        */
/* ------------------------------------------------------------------ */

export const welcome = {
  headline: ["I build AI", "people", "actually", "use."],
  intro:
    "Hi, I'm Faiza. Final-year CSE at MIT-WPU, Pune. I've shipped AI features inside an enterprise ITSM product at BMC and built a crop disease detector that explains its own decisions.",
  primaryCta: "Explore My Work",
  secondaryCta: "Open Desktop",
  hint: "tip: click icons to open · drag edges to resize",
} as const;

/* ------------------------------------------------------------------ */
/* Projects                                                           */
/* ------------------------------------------------------------------ */

export type Fact = { label: string; value: string };
export type PipelineStep = { label: string; title: string; detail: string; highlight?: boolean };
export type Metric = { value: string; label: string };

export type CaseStudy = {
  meta: Fact[];
  problem: string[];
  approach: {
    intro: string[];
    pipelines: { title?: string; steps: PipelineStep[] }[];
    bullets?: string[];
  };
  decisions: string[];
  decisionsTodo?: string;
  results: Metric[];
  resultsNote?: string;
  learnings: string[];
  links: { label: string; href: string }[];
  linksNote?: string;
};

export type Project = {
  id: "ugao" | "smart_desk" | "career_consultant";
  folder: string;
  kicker: string;
  title: string;
  pitch: string;
  facts: Fact[];
  tags: string[];
  github: string;
  /**
   * Short silent screen recording (MP4) plus a still of its first frame. Set `ready: true` once
   * both files are in /public, so the site never requests a missing file.
   */
  demo?: { src: string; poster: string; alt: string; ready: boolean };
  caseStudy: CaseStudy;
};

export const projects: Project[] = [
  {
    id: "ugao",
    folder: "ugao",
    kicker: "CAPSTONE · TEAM OF 3",
    title: "Ugao: crop disease detection",
    pitch:
      "Upload a leaf photo and get the disease, how much of the leaf is affected, a LayerCAM heatmap showing why the model decided that, and a weather-based risk score. Then ask a farming chatbot follow-up questions in English, Hindi or Marathi.",
    facts: [
      { label: "role", value: "AI/ML engineer (model training, LayerCAM, severity estimation)" },
      { label: "scope", value: "Apple, corn, potato, tomato · 21 disease classes" },
      {
        label: "results",
        value:
          "98.5% on PlantVillage test · 65.2% on PlantDoc field photos (from 37.9%) · 66.9% on a 918-image PlantSeg holdout",
      },
      { label: "tested", value: "130+ pytest tests · MIT licence" },
    ],
    tags: [
      "EfficientNet-B4",
      "PyTorch",
      "LayerCAM",
      "MobileSAM",
      "OpenCV",
      "Streamlit",
      "SQLite",
      "Gemini",
      "Ollama",
    ],
    github: "https://github.com/faizaafif/Ugao",
    demo: {
      src: "/ugao-demo.mp4",
      poster: "/ugao-demo-poster.jpg",
      alt: "Ugao demo: the result for an apple leaf. Cedar Apple Rust at 66.1% confidence, the photo beside its heatmap, 7.9% of the leaf affected (mild), treatment steps, and a weather-based disease risk of 60.2 out of 100 for Pune.",
      ready: true,
    },
    caseStudy: {
      meta: [
        {
          label: "role",
          value: "AI/ML engineer: model training, LayerCAM explainability, severity estimation",
        },
        { label: "team", value: "Team of 3" },
        { label: "timeline", value: "Jul – Dec 2026" },
        {
          label: "stack",
          value:
            "PyTorch · OpenCV · MobileSAM · Streamlit · SQLite · OpenWeatherMap · Gemini · Ollama",
        },
      ],
      problem: [
        "A leaf-disease classifier can look excellent in the lab and still fail in a farmer's field. Trained only on PlantVillage lab photos, our model scored **99.6%** on its test set, but only **37.9%** on real field photos (PlantDoc).",
        "A label alone also isn't advice. Ugao shows **where on the leaf** the disease is, estimates **how much of the leaf is affected**, scores the **risk given today's weather**, and answers follow-up questions in English, Hindi and Marathi.",
      ],
      approach: {
        intro: [
          "An ImageNet-pretrained **EfficientNet-B4** fine-tuned in PyTorch on **21 classes** of apple, corn, potato and tomato leaves. It was first trained on PlantVillage lab photos (19,134 train · 4,101 val · 4,100 test), then fine-tuned on **5,187 field photos from five public datasets**: PlantDoc, Plant Pathology 2021, CD&S corn, Tomato-Village and an Irish potato set.",
          "The app is built in Streamlit. Each photo goes through two stages:",
        ],
        pipelines: [
          {
            title: "Diagnosis",
            steps: [
              { label: "input", title: "Leaf photo + crop", detail: "The farmer picks the crop" },
              {
                label: "check",
                title: "Photo quality",
                detail: "Too small, dark, bright or blurry → retake",
              },
              {
                label: "model",
                title: "EfficientNet-B4",
                detail: "Crop's classes only · 4-view averaging",
                highlight: true,
              },
              {
                label: "explain",
                title: "LayerCAM",
                detail: "Two blocks fused, flip-averaged",
                highlight: true,
              },
            ],
          },
          {
            title: "Advice",
            steps: [
              {
                label: "severity",
                title: "Affected leaf area",
                detail: "MobileSAM leaf outline + OpenCV HSV lesions",
              },
              { label: "risk", title: "Risk score", detail: "Disease, severity and live weather" },
              {
                label: "advise",
                title: "Farming chatbot",
                detail: "Gemini, local Llama 3.1 fallback",
              },
            ],
          },
        ],
        bullets: [
          "**Risk:** 100 × (0.45 × disease probability + 0.25 × severity + 0.30 × weather). The weather part uses OpenWeatherMap humidity, rainfall and temperature, scored against each disease's favourable range. It is a documented advisory rule, not a trained forecast.",
          "**Chatbot guardrails:** answers about a result come only from the result on screen and the disease information file. A separate yes/no check politely refuses non-farming questions, and answers that mention a pesticide dose get a warning note.",
          "**Accounts:** passwords hashed with scrypt, login tokens stored only as SHA-256 hashes, slow-down after repeated wrong passwords, and every query scoped to its owner. Farms, crops, detection history and chats live in SQLite.",
        ],
      },
      decisions: [
        "**EfficientNet-B4 as the backbone.** EfficientNet scales depth, width and image size together, so it gets more accuracy per parameter than ResNet-50, and its ImageNet pretraining helps on real field photos (the base paper's custom CNN had none). B4 (~19M parameters) was the largest that would train on our 4 GB GPU. The trade-offs: we trained at 320 px instead of B4's native 380 px to keep training time workable, the ~70 MB model is too big for a phone without a smaller distilled version, and we didn't benchmark other architectures, because the question was the lab-to-field gap, not which network is best.",
        "**Closing the lab-to-field gap.** Fine-tuning on field photos raised PlantDoc accuracy from 37.9% to 65.2%. Training photos were capped at 300 per class per source so no single dataset dominates.",
        "**Testing on data the model had never seen.** Scored on a separate 918-image PlantSeg holdout. Near-duplicates (perceptual hash, mirrored images included) of any training photo were removed so they couldn't leak in.",
        "**The farmer picks the crop.** Only that crop's classes are compared, so a tomato leaf can never be called corn rust. Each photo is also scored as four copies (as is, mirrored, upside down, centre zoom), which lifts PlantSeg accuracy from 66.9% to 68.6%.",
        '**Saying "unclear" instead of guessing.** Photos that are too small, dark, bright or blurry, or predictions below 60% confidence or with under a 15-point lead over the runner-up, ask the farmer for a new photo.',
        "**LayerCAM instead of Grad-CAM.** Grad-CAM on the last block showed one or two big blobs, so leaves with many small spots looked wrong. LayerCAM weights each position by its own gradient, so separate spots show up separately. Fusing two blocks and averaging over flipped copies then raised heat on lesions from 1.52× (one block) to 1.87× the leaf average.",
        '**Severity from segmentation, not the heatmap.** Lesion area ÷ leaf area, with OpenCV HSV rules: Mild under 10%, Moderate 10–25%, Severe 25%+. On field photos, green grass merged into the "leaf", so MobileSAM (optional) outlines the diagnosed leaf from a point near the heatmap peak. Healthy leaves measure a median of 0.0%.',
        '**Marathi through translation.** Llama 3.1 8B doesn\'t officially support Marathi, so the question is translated to English with NLLB-200, answered, and translated back. A farming glossary fixes terms NLLB got wrong (कांदा came out as "peanut").',
      ],
      results: [
        {
          value: "98.5%",
          label: "PlantVillage test accuracy, 21 classes (98.7% with 4-view averaging)",
        },
        { value: "65.2%", label: "PlantDoc field accuracy, up from 37.9%" },
        { value: "66.9%", label: "918-image PlantSeg holdout (68.6% with 4-view averaging)" },
        { value: "1.87×", label: "heat on lesions vs. leaf average (up from 1.52×)" },
        { value: "130+", label: "pytest tests" },
        {
          value: "60 ms",
          label: "median per prediction on a laptop CPU, no GPU (~250 ms with 4-view averaging)",
        },
      ],
      learnings: [
        "**The gap is bigger than it looks.** A model trained only on lab photos fell from 99.6% to 37.9% on field photos. Fine-tuning on 888 field photos brought back 27 points, and adding four more field datasets helped on unseen PlantSeg photos (68.6%) but not on PlantDoc.",
        "**More field photos where they're thinnest.** The weakest classes (tomato bacterial spot, tomato mosaic virus, tomato and potato early blight) have only 70–123 field training photos each, against 300–445 for the rest. More real farmer photos of those diseases is the single biggest fix.",
        "**Next steps:** a stronger pretrained backbone (ConvNeXt, EfficientNetV2 or DINOv2), longer training with MixUp/CutMix, and a lesion segmentation model trained on PlantSeg.",
        "**What I'd do differently:** collect our own farm photos from the start instead of relying on web images, and go straight to Streamlit. We built a React + FastAPI version first and then dropped it.",
      ],
      links: [{ label: "GitHub repo", href: "https://github.com/faizaafif/Ugao" }],
      linksNote:
        "Ugao runs locally: PyTorch needs more memory than free hosting plans give, so there's no hosted demo. The demo video in ugao/README.md shows it running.",
    },
  },
  {
    id: "smart_desk",
    folder: "smart_desk",
    kicker: "INTERNSHIP · BMC SOFTWARE",
    title: "Smart Desk",
    pitch:
      "An AI-first ITSM workspace for service-desk agents and managers, where agents ask about tickets in plain language through HelixGPT.",
    facts: [
      { label: "built", value: "Dynamic Table, Loader and Work Summary components" },
      {
        label: "shipped",
        value: "HelixGPT Chat as a floating toggle widget (RX SDK/Angular level)",
      },
      { label: "fixed", value: "CSS scoping between Angular Split panes and Bootstrap" },
      { label: "set up", value: "Angular/NX monorepo + RX SDK Maven toolchain" },
    ],
    tags: ["Angular", "NX", "RX SDK", "HelixGPT", "Azure OpenAI"],
    github: "https://github.com/faizaafif",
    caseStudy: {
      meta: [
        { label: "role", value: "Software trainee intern, BMC Helix" },
        { label: "team", value: "[team]" },
        { label: "timeline", value: "Jan – Jun 2026 (six months)" },
        { label: "stack", value: "Angular · NX · RX SDK · Maven · Azure OpenAI" },
      ],
      problem: [
        'Smart Desk is an AI-first ITSM workspace for service-desk agents and managers, built on BMC Helix. Agents need ticket data in front of them, and a way to ask about it in plain language, for example **"Show P1 tickets breaching SLA today"**.',
        "[Faiza: the agent's workflow before Smart Desk, in terms that are already public.]",
      ],
      approach: {
        intro: [
          "Angular UI in an NX monorepo on the RX SDK. Two pieces of my work fit together in the workspace:",
        ],
        pipelines: [
          {
            title: "Ticket data in the workspace",
            steps: [
              { label: "logic", title: "Innovation Studio processes", detail: "BMC Helix" },
              { label: "data", title: "ITSM ticket data", detail: "Surfaced to the UI" },
              {
                label: "ui",
                title: "Dynamic Table · Loader · Work Summary",
                detail: "Reusable Angular components",
                highlight: true,
              },
            ],
          },
          {
            title: "Plain-language ticket queries",
            steps: [
              { label: "agent", title: "Floating toggle widget", detail: "RX SDK + Angular level" },
              { label: "ai", title: "HelixGPT Chat", detail: "Azure OpenAI", highlight: true },
              {
                label: "answer",
                title: "Ticket query results",
                detail: "On demand, in the workspace",
              },
            ],
          },
        ],
      },
      decisions: [
        "Built **Dynamic Table, Loader and Work Summary** as reusable Angular components, wired into BMC Helix Innovation Studio processes.",
        "Integrated **HelixGPT Chat as a floating toggle widget** at the RX SDK and Angular level, so agents can open it on demand.",
        "Resolved **CSS scoping conflicts** between Angular Split panes and Bootstrap utility classes, keeping the multi-pane layout consistent across views.",
        "Set up the **Angular/NX monorepo and RX SDK Maven toolchain** (missing vendor packages, RX_SDK_HOME misconfiguration, Angular CLI conflicts). That setup became the base for later feature work.",
      ],
      decisionsTodo: '[Faiza: the "why" behind each choice and what was traded off.]',
      results: [],
      resultsNote:
        "[Faiza: real, shareable outcomes only (shipped? adopted by which team? any measured impact?).]",
      learnings: ["[Faiza: learnings.]"],
      links: [],
      linksNote:
        "Internal BMC Software project, so there's no public repo or demo. Happy to walk through it in an interview.",
    },
  },
  {
    id: "career_consultant",
    folder: "ai_career_consultant",
    kicker: "FULL STACK · GEN AI",
    title: "AI Career Consultant",
    pitch:
      "A step-by-step consultation about a student's background, skills, interests, personality and constraints, turned into ranked career matches with a confidence score, the reasoning, a learning roadmap, and the paths it ruled out and why. Then the student can ask the consultant follow-up questions.",
    facts: [
      {
        label: "built",
        value: "Angular 17 frontend · Express API · FastAPI AI service",
      },
      { label: "ai", value: "Gemini 2.5 Flash with schema-constrained JSON output" },
      {
        label: "output",
        value:
          "Top matches with confidence and roadmap · alternatives · rejected paths with reasons",
      },
    ],
    tags: [
      "Angular",
      "TypeScript",
      "Node.js",
      "Express",
      "FastAPI",
      "Pydantic",
      "Gemini",
      "MongoDB",
    ],
    github: "https://github.com/faizaafif/ai-career-consultant",
    caseStudy: {
      meta: [
        {
          label: "role",
          value: "Full stack: Angular frontend, Express API, FastAPI + Gemini service",
        },
        { label: "team", value: "Solo" },
        { label: "timeline", value: "Feb – Dec 2026" },
        {
          label: "stack",
          value:
            "Angular 17 · TypeScript · Node.js/Express · Python/FastAPI · Pydantic · Gemini · MongoDB",
        },
      ],
      problem: [
        "Most career quizzes map a few answers to a fixed list of jobs. A student needs advice that weighs **everything at once**: what they studied, what they're good at, what they enjoy, how they like to work, and real constraints like location, further study and financial pressure.",
        "They also need to know **why**: why a path fits, what to learn next, and which options were ruled out and for what reason.",
      ],
      approach: {
        intro: ["Three services, each with one job:"],
        pipelines: [
          {
            title: "Consultation",
            steps: [
              {
                label: "frontend",
                title: "Guided questionnaire",
                detail:
                  "Angular · background → skills → interests → personality → constraints → review",
              },
              { label: "api", title: "Express API", detail: "Timeouts and error mapping" },
              { label: "ai service", title: "FastAPI", detail: "Pydantic-validated profile" },
              {
                label: "model",
                title: "Gemini 2.5 Flash",
                detail: "JSON constrained to the response schema",
                highlight: true,
              },
              {
                label: "result",
                title: "Career roadmap",
                detail: "Ranked matches, alternatives, rejections",
              },
            ],
          },
          {
            title: "Follow-up chat",
            steps: [
              { label: "ask", title: "Student's question", detail: "On the result page" },
              {
                label: "context",
                title: "Profile + analysis + history",
                detail: "Sent with every turn",
                highlight: true,
              },
              { label: "reply", title: "Gemini", detail: "Plain-text, practical answer" },
            ],
          },
        ],
        bullets: [
          '**Result page:** top matches ranked with a confidence score, the reasoning and a step-by-step learning roadmap, then alternative options and a "why some paths were not recommended" section.',
          "**No lost answers:** the answers and the result are mirrored to sessionStorage, so a refresh keeps them and closing the tab clears them.",
          "**History:** every analysis and chat is saved to MongoDB as a background task after the response has been sent.",
        ],
      },
      decisions: [
        "**Schema-constrained output instead of parsing free text.** The same Pydantic model that validates the API response is given to Gemini as its response schema, so it can only return the expected JSON shape. The Angular interfaces mirror that model.",
        "**One retry on broken output.** If Gemini stops at the token limit or returns JSON that fails validation, the service tries once more before returning a clear error.",
        "**Rejected paths are part of the answer.** The prompt asks the model to rule out unrealistic options and say why, so the student sees what was considered, not just the winners.",
        "**A grounded follow-up chat.** Each turn sends the profile, the earlier analysis and the conversation so far, and the prompt tells the model to say when it doesn't know instead of making things up.",
        "**Errors the user can act on.** Gemini errors become client-safe messages with the right status (busy → try again shortly), and the Express layer turns timeouts into 504 and an unreachable AI service into 503.",
        "**Saving never slows the answer.** MongoDB timeouts are cut from pymongo's ~30 s default to 2 s, and records are written after the response, so a slow or down database never delays a recommendation.",
      ],
      decisionsTodo:
        "[Faiza: why a separate Python AI service behind the Express API, and anything you traded away.]",
      results: [],
      resultsNote: "[Faiza: outcomes worth sharing: a demo, people who used it, feedback.]",
      learnings: ["[Faiza: learnings and next steps.]"],
      links: [{ label: "GitHub repo", href: "https://github.com/faizaafif/ai-career-consultant" }],
    },
  },
];

/** Entries in the Projects file explorer. */
export const projectFolders = [
  { name: "ugao", opens: "readme-ugao" },
  { name: "smart_desk", opens: "readme-smart_desk" },
  { name: "ai_career_consultant", opens: "readme-career_consultant" },
] as const;

/* ------------------------------------------------------------------ */
/* Terminal (competitive programming)                                 */
/* ------------------------------------------------------------------ */

/** LeetCode numbers, typed in from the public profile: update them here when they change. */
export const leetcode = {
  handle: "faizaa_",
  url: "https://leetcode.com/u/faizaa_/",
  asOf: "December 2026",
  difficulties: [
    { label: "Easy", solved: 85, color: "#1CB8B8" },
    { label: "Medium", solved: 31, color: "#F5B300" },
    { label: "Hard", solved: 4, color: "#EF4743" },
  ],
  languages: "C++, Java",
  topics: "Graphs, dynamic programming",
};

export const leetcodeSolved = leetcode.difficulties.reduce((n, d) => n + d.solved, 0);

export const cpStats = {
  command: "cat cp_stats.txt",
  rows: [
    { key: "languages", value: leetcode.languages },
    { key: "problems solved", value: `${leetcodeSolved}+ (LeetCode)` },
    {
      key: "leetcode",
      value: leetcode.difficulties.map((d) => `${d.solved} ${d.label.toLowerCase()}`).join(" · "),
    },
    { key: "favourite topics", value: "graphs, DP" },
  ],
  profileUrl: leetcode.url,
};

/* ------------------------------------------------------------------ */
/* Skills                                                             */
/* ------------------------------------------------------------------ */

const DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";
const SI = "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/";

export type GlobeSkill = { name: string; src?: string; text?: string; bg?: string; fg?: string };

/** Ordered by importance: the first 24 are shown on phones. */
export const globeSkills: GlobeSkill[] = [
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
  { name: "Azure OpenAI / OpenAI", text: "AI", bg: "#1B1B2F", fg: "#F8F7FB" },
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
  { name: "Tailwind CSS", src: DEV + "tailwindcss/tailwindcss-original.svg" },
  { name: "Figma", src: DEV + "figma/figma-original.svg" },
  { name: "Prisma", src: DEV + "prisma/prisma-original.svg" },
  { name: "Supabase", src: DEV + "supabase/supabase-original.svg" },
  { name: "Tesseract OCR", text: "OCR", bg: "#5236B8", fg: "#FFFFFF" },
  { name: "SQLite", src: DEV + "sqlite/sqlite-original.svg" },
  { name: "Streamlit", src: DEV + "streamlit/streamlit-original.svg" },
  { name: "Ollama", src: SI + "ollama.svg" },
  { name: "Maven", src: DEV + "maven/maven-original.svg" },
  { name: "HTML5", src: DEV + "html5/html5-original.svg" },
  { name: "CSS3", src: DEV + "css3/css3-original.svg" },
];

/** Core skills repeated so the sphere looks full (30–45 tiles, no invented skills). */
export const globeRepeats = ["Python", "C++", "React", "PyTorch", "Java", "TypeScript"];

export const skillGroups: { title: string; items: string[] }[] = [
  { title: "LANGUAGES", items: ["C++", "Java", "Python", "TypeScript", "JavaScript", "SQL", "C"] },
  {
    title: "AI / ML",
    items: [
      "PyTorch",
      "TensorFlow",
      "EfficientNet",
      "LayerCAM",
      "OpenCV",
      "scikit-learn",
      "Gemini",
      "Ollama",
    ],
  },
  {
    title: "WEB",
    items: ["React", "Next.js", "Angular", "NX", "FastAPI", "Node.js", "Express", "Streamlit"],
  },
  {
    title: "DATA & TOOLS",
    items: [
      "PostgreSQL",
      "MongoDB",
      "SQLite",
      "Prisma",
      "Supabase",
      "Git",
      "Maven",
      "Docker",
      "AWS",
      "Linux",
      "Figma",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* About.txt                                                          */
/* ------------------------------------------------------------------ */

export const about = {
  file: "about_me.txt",
  paragraph:
    "I'm a final-year computer science student at MIT World Peace University, Pune. I like building AI that people can trust and actually use, and I've been doing competitive programming in C++ and Java for years.",
  facts: [
    { label: "education", value: "B.Tech CSE, MIT-WPU · 2023–2027 · CGPA 8.16" },
    {
      label: "internship",
      value: "Software trainee intern, BMC Software (BMC Helix) · Jan–Jun 2026",
    },
    { label: "looking for", value: "SDE and ML roles, 2027" },
    { label: "based in", value: "Pune, India" },
  ] satisfies Fact[],
};

/* ------------------------------------------------------------------ */
/* Desktop icon properties (right-click → Properties)                 */
/* ------------------------------------------------------------------ */

export type IconProperties = { type: string; description: string };

/** Keyed by the app each desktop icon opens (see DESKTOP_ICONS in lib/apps.ts). */
export const iconProperties: Record<string, IconProperties> = {
  welcome: {
    type: "Application",
    description: "Welcome.exe: who I am and what I build, on one screen. Start here.",
  },
  projects: {
    type: "File folder",
    description:
      "My projects: Ugao, Smart Desk and AI Career Consultant, each with a README and a case study.",
  },
  education: {
    type: "File folder",
    description: "College, Class 12 and Class 10: schools, years and scores.",
  },
  leetcode: {
    type: "File folder",
    description:
      "My LeetCode stats: problems solved by difficulty, languages and favourite topics, with a link to my profile.",
  },
  skills: {
    type: "Application",
    description:
      "Skills.app: a 3D globe of the languages, frameworks and tools I use, with the full list by category below it.",
  },
  about: {
    type: "Text document",
    description:
      "About.txt: a short intro covering what I study, what I like building and what I'm looking for.",
  },
  resume: {
    type: "PDF document",
    description: "Resume.pdf: my one-page resume. View it here or download it.",
  },
  contact: {
    type: "Application",
    description: "Contact.app: email, LinkedIn, GitHub and LeetCode, each with a one-click copy.",
  },
  play: {
    type: "Application",
    description: "Play.exe: a three-question Big-O quiz.",
  },
};

/* ------------------------------------------------------------------ */
/* Education folder                                                   */
/* ------------------------------------------------------------------ */

export type EducationEntry = {
  folder: string;
  kicker: string;
  school: string;
  qualification: string;
  facts: Fact[];
};

export const education = {
  path: "~/faiza/education",
  entries: [
    {
      folder: "college",
      kicker: "COLLEGE · AUG 2023 – JUN 2027",
      school: "MIT World Peace University, Pune",
      qualification: "B.Tech., Computer Science and Engineering",
      facts: [
        { label: "cgpa", value: "8.16 / 10" },
        {
          label: "coursework",
          value:
            "Data Structures & Algorithms · OOP · DBMS · Operating Systems · Computer Networks",
        },
      ],
    },
    {
      folder: "class_12",
      kicker: "CLASS 12 · 2022",
      school: "Delhi Public School, R.K. Puram, New Delhi",
      qualification: "Class 12, CBSE",
      facts: [{ label: "score", value: "92.6%" }],
    },
    {
      folder: "class_10",
      kicker: "CLASS 10 · 2020",
      school: "St. Michael's School, Siliguri",
      qualification: "Class 10, ICSE",
      facts: [{ label: "score", value: "97%" }],
    },
  ] satisfies EducationEntry[],
};

/* ------------------------------------------------------------------ */
/* Resume.pdf                                                         */
/* ------------------------------------------------------------------ */

export const resume = {
  file: "resume.pdf",
  blurb: "One page: experience, projects, skills and education. Updated December 2026.",
} as const;

/* ------------------------------------------------------------------ */
/* Contact.app                                                        */
/* ------------------------------------------------------------------ */

export const contact = {
  heading: "Let's talk.",
  blurb: "Hiring for an SDE or ML role? I usually reply within a day.",
  rows: [
    { key: "email", display: profile.email, href: `mailto:${profile.email}`, copy: profile.email },
    {
      key: "github",
      display: profile.github.handle,
      href: profile.github.url,
      copy: profile.github.url,
    },
    {
      key: "linkedin",
      display: profile.linkedin.handle,
      href: profile.linkedin.url,
      copy: profile.linkedin.url,
    },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Play.exe: Big-O quiz                                               */
/* ------------------------------------------------------------------ */

export const quiz = {
  title: "BIG-O QUIZ",
  questions: [
    {
      q: "Binary search on a sorted array?",
      options: ["O(n)", "O(log n)", "O(n log n)"],
      answer: 1,
    },
    { q: "Two nested loops over n items?", options: ["O(n²)", "O(2n)", "O(n)"], answer: 0 },
    { q: "Average hash-map lookup?", options: ["O(log n)", "O(n)", "O(1)"], answer: 2 },
  ],
  perfect: "Perfect score. You might be a competitive programmer.",
  partial: (score: number, total: number) =>
    `You got ${score}/${total}. Faiza would have got ${total}/${total}.`,
};

/* ------------------------------------------------------------------ */
/* Recruiter mode                                                     */
/* ------------------------------------------------------------------ */

export const recruiter = {
  badge: "RECRUITER MODE · 30-SECOND VERSION",
  heading: "Faiza — AI/ML software engineer",
  sub: "Final-year B.Tech CSE, MIT World Peace University, Pune (CGPA 8.16) · Graduating June 2027 · Open to SDE and ML roles",
  cards: [
    {
      title: "EXPERIENCE",
      body: "Software trainee intern, BMC Software (BMC Helix), Jan–Jun 2026. Built Angular UI components and integrated the HelixGPT chat for Smart Desk, an AI-first ITSM workspace.",
    },
    {
      title: "TOP PROJECT",
      body: "Ugao: crop disease detection, 4 crops and 21 classes, EfficientNet-B4 with LayerCAM explanations. 98.5% on PlantVillage test, 66.9% on real field photos.",
    },
    {
      title: "PROBLEM SOLVING",
      body: "Competitive programmer in C++ and Java. 120+ LeetCode problems (85 easy · 31 medium · 4 hard).",
    },
    {
      title: "STACK",
      body: "Python, PyTorch, FastAPI · Angular, React, Next.js · C++, Java · SQL, MongoDB",
    },
  ],
  explore: "Explore the desktop instead",
} as const;

/* ------------------------------------------------------------------ */
/* Mobile                                                             */
/* ------------------------------------------------------------------ */

export const mobileToast = "Best explored on a laptop. Tap Recruiter mode for the quick version.";

/* ---------- Desktop pet ---------- */

/**
 * What the desktop pet says, one short bubble at a time. "news" comes live from Hacker News;
 * everything else is here. Facts are kept to well-established ones.
 */
export const petMessages = {
  name: "pixi",
  water: [
    "Hydration check: have a sip of water.",
    "Psst. When did you last drink some water?",
    "Water break! Your brain is about 75% water.",
    "Stretch, blink, sip some water. Then carry on.",
  ],
  facts: [
    "Octopuses have three hearts and blue blood.",
    "The first computer “bug” was a real moth, found in the Harvard Mark II in 1947.",
    "A day on Venus is longer than a year on Venus.",
    "Botanically, bananas are berries and strawberries aren't.",
    "Python is named after Monty Python, not the snake.",
    "Sharks are older than trees.",
    "The Eiffel Tower grows about 15 cm taller in summer as the iron expands.",
    "Wombats make cube-shaped poop.",
    "Cats spend around 12 to 16 hours a day asleep. Goals.",
    "Honey found in ancient Egyptian tombs was still edible.",
  ],
  jokes: [
    "Why do programmers prefer dark mode? Because light attracts bugs.",
    "There are 10 kinds of people: those who understand binary and those who don't.",
    "I'd tell you a UDP joke, but you might not get it.",
    "A SQL query walks into a bar, goes up to two tables and asks: “Can I join you?”",
    "Why did the cat sit on the computer? To keep an eye on the mouse.",
    "How many programmers does it take to change a light bulb? None. That's a hardware problem.",
  ],
  info: [
    "Right-click the desktop to change the wallpaper.",
    "The wallpaper follows your clock: day, evening or night.",
    "Open the Terminal and type help to see what it can do.",
    "Right-click any icon to add it to your favourites.",
    "Drag a window's edges to resize it.",
    "Try the 20-20-20 rule: every 20 minutes, look 20 feet away for 20 seconds.",
  ],
  newsPrefix: "From Hacker News:",
} as const;
