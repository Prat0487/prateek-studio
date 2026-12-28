export type ProjectCategory = "Web Apps" | "3D & Motion" | "Systems" | "AI Tools";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  year: string;
  role: string;
  client: string;
  featured: boolean;
  likes: number;
  views: number;
  status: "Live" | "Open Source" | "Case Study";
  palette: [string, string, string];
  stack: string[];
  metrics: ProjectMetric[];
  liveUrl: string;
  repoUrl: string;
  challenge: string;
  solution: string;
  outcome: string;
  highlights: string[];
}

export interface ArticleBlock {
  type: "heading" | "paragraph" | "code" | "callout" | "quote" | "checklist";
  content: string;
  language?: string;
  items?: string[];
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  tags: string[];
  likes: number;
  views: number;
  featured?: boolean;
  blocks: ArticleBlock[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  org: string;
  summary: string;
  tags: string[];
}

export interface SkillGroup {
  name: string;
  description: string;
  skills: { name: string; level: number }[];
}

export const SITE_CONFIG = {
  name: "Prateek Studio",
  tagline: "Principal engineering consulting for web, cloud & AI.",
  description:
    "Independent consulting & freelancing studio helping startups and engineering teams ship flagship Next.js apps, resilient Cloud/DevOps platforms, and production AI/MLOps pipelines.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://prateek-studio-955.netlify.app",
  email: "hello@prateek-studio.dev",
  bookingUrl: "https://cal.com", // Replace with your live Cal.com or Calendly link
  location: "India · UTC+5:30",
  availability: "Accepting 2 consulting clients for Q1 2027",
  socials: [
    { label: "GitHub", href: "https://github.com/Prat0487" },
    { label: "X / Twitter", href: "https://x.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
};

export interface ServicePackage {
  id: string;
  name: string;
  tagline: string;
  startingPrice: string;
  cadence: string;
  timeline: string;
  idealFor: string;
  intent: "Project Inquiry" | "Cloud & DevOps Advisory" | "AI / MLOps Architecture";
  budget: "Under $10k" | "$10k – $25k" | "$25k – $60k" | "$60k+" | "Flexible / Exploring";
  featured?: boolean;
  deliverables: string[];
  ctaLabel: string;
}

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "cloud-architecture-audit",
    name: "Architecture & Cloud Audit",
    tagline: "Rapid diagnostic to cut latency, cloud waste, and delivery bottlenecks.",
    startingPrice: "$2,500",
    cadence: "Fixed fee",
    timeline: "1 – 2 Weeks",
    idealFor: "Teams preparing to scale or wrestling with slow builds, outages, or rising AWS/Azure/GCP bills.",
    intent: "Cloud & DevOps Advisory",
    budget: "Under $10k",
    deliverables: [
      "Full codebase, Core Web Vitals & API bottleneck review",
      "Kubernetes, Terraform/CDK & CI/CD security posture audit",
      "Prioritized 30/60/90-day remediation roadmap",
      "Executive walkthrough call + recorded video summary",
    ],
    ctaLabel: "Book an Audit",
  },
  {
    id: "flagship-build-sprint",
    name: "Flagship Build Sprint",
    tagline: "End-to-end delivery of an interactive product, dashboard, or AI pipeline.",
    startingPrice: "$6,500",
    cadence: "Starting scope",
    timeline: "3 – 6 Weeks",
    idealFor: "Founders and product squads launching an MVP, redesigning a core dashboard, or shipping MLOps tooling.",
    intent: "Project Inquiry",
    budget: "$10k – $25k",
    featured: true,
    deliverables: [
      "Production Next.js / TypeScript app, API routes & auth",
      "Design system tokens, motion polish & responsive QA",
      "Automated CI/CD pipeline, observability & SEO setup",
      "Full source ownership, docs & clean team handoff",
    ],
    ctaLabel: "Start a Sprint",
  },
  {
    id: "fractional-principal",
    name: "Fractional Principal Retainer",
    tagline: "Senior hands-on engineering & architecture leadership on tap.",
    startingPrice: "$4,500",
    cadence: "per month",
    timeline: "Ongoing · Cancel anytime",
    idealFor: "Growing startups that need principal-level momentum across Full-Stack, DevOps, and AI without a full-time hire.",
    intent: "AI / MLOps Architecture",
    budget: "$10k – $25k",
    deliverables: [
      "Dedicated weekly engineering & architecture delivery hours",
      "Async PR reviews, RFC feedback & incident pairing",
      "Direct Slack/Teams channel with 24h response SLA",
      "Continuous roadmap tuning, cost & performance checks",
    ],
    ctaLabel: "Reserve Retainer",
  },
];

export const CONSULTING_GUARANTEES = [
  {
    title: "Direct Principal Execution",
    description: "You work directly with the engineer writing the architecture and code—never handed off to junior teams.",
  },
  {
    title: "Milestone Transparency",
    description: "Weekly live demos, preview URLs on every pull request, and async progress updates with zero surprises.",
  },
  {
    title: "Performance & Security Baseline",
    description: "Strict TypeScript, Zod validation, WCAG AA accessibility, CI checks, and Core Web Vitals come standard.",
  },
  {
    title: "100% IP & Clean Handoff",
    description: "You own every line of code, Terraform module, and documentation artifact from day one.",
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "chronos-observability",
    title: "Chronos Telemetry",
    tagline: "Sub-second distributed tracing & live topology workbench",
    description:
      "A high-density observability console built for platform teams to inspect millions of spans with 60fps canvas timelines, keyboard-first filtering, and instant flame-graph zoom.",
    category: "Web Apps",
    year: "2026",
    role: "Lead Design Engineer",
    client: "NordicGrid Cloud",
    featured: true,
    likes: 342,
    views: 18400,
    status: "Live",
    palette: ["#6366f1", "#06b6d4", "#0e1017"],
    stack: ["Next.js", "TypeScript", "WebGL", "Recharts", "Tailwind CSS", "Redis"],
    metrics: [
      { label: "Frame Budget", value: "60 fps" },
      { label: "Query Latency", value: "38 ms" },
      { label: "Daily Spans", value: "420M+" },
    ],
    liveUrl: "https://aether-studio.example.com/demos/chronos",
    repoUrl: "https://github.com/example/chronos",
    challenge:
      "Engineering teams were drowning in sluggish DOM tables whenever incident volume spiked past 100k spans per minute, delaying root-cause analysis during outages.",
    solution:
      "Replaced heavy row trees with a virtualized hybrid canvas renderer paired with a global command bar, incremental Web Worker indexing, and keyboard-navigable trace slices.",
    outcome:
      "Cut median incident triage time by 47% across 140+ engineers while keeping browser memory flat during 4-hour live debugging sessions.",
    highlights: [
      "Keyboard-first query builder with instant autocomplete",
      "Real-time anomaly sparklines streamed over WebSockets",
      "WCAG AA contrast tokens across high-density dark and light modes",
      "Zero-layout-shift streaming via React Server Components & Suspense",
    ],
  },
  {
    slug: "orbital-shader-kit",
    title: "Orbital Shader Kit",
    tagline: "Interactive Three.js geometry & particle choreography engine",
    description:
      "An open-source creative coding toolkit featuring cursor-reactive particle fields, custom GLSL Fresnel halos, adaptive pixel ratios, and automatic reduced-motion fallbacks.",
    category: "3D & Motion",
    year: "2026",
    role: "Creator & Maintainer",
    client: "Open Source",
    featured: true,
    likes: 518,
    views: 29100,
    status: "Open Source",
    palette: ["#818cf8", "#f43f5e", "#07080c"],
    stack: ["Three.js", "GLSL", "TypeScript", "Framer Motion", "Vite"],
    metrics: [
      { label: "GitHub Stars", value: "4.2k" },
      { label: "Gzipped Core", value: "19 KB" },
      { label: "Mobile FPS", value: "58 fps" },
    ],
    liveUrl: "https://aether-studio.example.com/playground",
    repoUrl: "https://github.com/example/orbital-kit",
    challenge:
      "Most WebGL marketing scenes sacrifice battery life, ignore reduced-motion preferences, and break completely on devices without hardware acceleration.",
    solution:
      "Built a progressive renderer that dynamically tunes particle counts to device frame timing, pauses off-screen via IntersectionObserver, and swaps in a crisp CSS fallback when needed.",
    outcome:
      "Adopted by 180+ production sites for hero storytelling while consistently preserving 95+ Lighthouse performance scores.",
    highlights: [
      "Automatic GPU frame-budget throttling",
      "Seamless theme-color morphing between light and dark palettes",
      "Zero-dependency easing primitives synced with scroll progress",
      "Accessible prefers-reduced-motion degradation baked in",
    ],
  },
  {
    slug: "prisma-design-system",
    title: "Prism Token System",
    tagline: "Multi-brand design tokens, accessible primitives & live docs",
    description:
      "A comprehensive component library uniting 52 accessible React primitives, automated contrast auditing, Figma variable sync, and interactive live documentation.",
    category: "Systems",
    year: "2025",
    role: "Staff Frontend Architect",
    client: "FinCore Platform",
    featured: true,
    likes: 289,
    views: 15600,
    status: "Case Study",
    palette: ["#10b981", "#06b6d4", "#0d1412"],
    stack: ["React 19", "TypeScript", "Tailwind v4", "Radix UI", "Storybook"],
    metrics: [
      { label: "Components", value: "52" },
      { label: "A11y Score", value: "100%" },
      { label: "Build Reuse", value: "84%" },
    ],
    liveUrl: "https://aether-studio.example.com/playground",
    repoUrl: "https://github.com/example/prism-tokens",
    challenge:
      "Four product squads maintained diverging CSS frameworks, causing inconsistent focus rings, broken dark themes, and duplicated engineering work.",
    solution:
      "Unified tokens in CSS custom properties mapped cleanly to Tailwind v4 @theme definitions, backed by CI contrast checks and live interactive sandboxes.",
    outcome:
      "Accelerated new feature delivery by 35% and eliminated 120+ tracked accessibility regressions inside the first quarter.",
    highlights: [
      "Single-source CSS variable theme & accent engine",
      "Automated WCAG contrast verification in pull requests",
      "Strict keyboard navigation & screen-reader announcements",
      "Zero-runtime styling overhead for Server Components",
    ],
  },
  {
    slug: "synapse-copilot-canvas",
    title: "Synapse Canvas",
    tagline: "Multiplayer spatial workspace with streaming AI workflows",
    description:
      "A node-based creative workbench combining real-time multiplayer cursors, streaming LLM synthesis blocks, versioned snapshots, and instant Markdown export.",
    category: "AI Tools",
    year: "2026",
    role: "Full-Stack Engineer",
    client: "Internal R&D",
    featured: true,
    likes: 412,
    views: 22800,
    status: "Live",
    palette: ["#f59e0b", "#6366f1", "#12100a"],
    stack: ["Next.js", "TypeScript", "CRDT / Yjs", "Streaming API", "Zod"],
    metrics: [
      { label: "Sync Latency", value: "24 ms" },
      { label: "First Token", value: "310 ms" },
      { label: "Active Teams", value: "620+" },
    ],
    liveUrl: "https://aether-studio.example.com/demos/synapse",
    repoUrl: "https://github.com/example/synapse-canvas",
    challenge:
      "Linear chat threads fall apart when product teams need to compare branching ideas, critique copy, and synthesize research side by side.",
    solution:
      "Designed an infinite zoomable canvas where every prompt node streams structured output into connected artifacts backed by conflict-free replicated state.",
    outcome:
      "Used weekly by product designers and founders to turn scattered notes into polished specs in under half the time.",
    highlights: [
      "Smooth inertial pan & zoom with minimap navigation",
      "Branching snapshot history with visual diff previews",
      "Schema-validated tool outputs powered by Zod",
      "Command palette actions for power users",
    ],
  },
  {
    slug: "veloce-commerce",
    title: "Veloce Storefront",
    tagline: "Headless commerce with tactile micro-interactions & instant search",
    description:
      "An editorial storefront experience pairing edge-cached product pages, optimistic cart state, fluid shared-element transitions, and zero-flicker variant switching.",
    category: "Web Apps",
    year: "2025",
    role: "Creative Technologist",
    client: "Atelier Veloce",
    featured: false,
    likes: 204,
    views: 11200,
    status: "Case Study",
    palette: ["#f43f5e", "#f59e0b", "#140c0f"],
    stack: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS", "Stripe"],
    metrics: [
      { label: "Conversion", value: "+28%" },
      { label: "LCP Time", value: "0.9 s" },
      { label: "Cart Drop", value: "-19%" },
    ],
    liveUrl: "https://aether-studio.example.com/demos/veloce",
    repoUrl: "https://github.com/example/veloce",
    challenge:
      "High-resolution lookbooks dragged mobile load times past 5 seconds and caused jarring reloads whenever shoppers filtered by size or color.",
    solution:
      "Combined Partial Prerendering, optimistic cart drawers, spring-driven product transitions, and instant client-side facet filtering.",
    outcome:
      "Increased mobile checkout conversion by 28% and achieved sub-second Largest Contentful Paint globally.",
    highlights: [
      "Instant optimistic cart drawer with keyboard escape",
      "Editorial scroll-linked storytelling bands",
      "Accessible swatch selectors and live stock announcements",
      "Structured SEO metadata & OpenGraph cards per SKU",
    ],
  },
  {
    slug: "soniq-wave-studio",
    title: "Soniq Field Lab",
    tagline: "Web Audio visualizer & tactile synthesizer interface",
    description:
      "A browser-based sound synthesis playground exploring responsive SVG waveforms, tactile rotary controls, low-latency Web Audio scheduling, and preset sharing.",
    category: "3D & Motion",
    year: "2025",
    role: "Solo Creator",
    client: "Independent Lab",
    featured: false,
    likes: 267,
    views: 14500,
    status: "Open Source",
    palette: ["#06b6d4", "#10b981", "#071114"],
    stack: ["Web Audio API", "React", "TypeScript", "Canvas 2D", "Framer Motion"],
    metrics: [
      { label: "Audio Latency", value: "12 ms" },
      { label: "Presets", value: "36" },
      { label: "Bundle Size", value: "42 KB" },
    ],
    liveUrl: "https://aether-studio.example.com/playground",
    repoUrl: "https://github.com/example/soniq-lab",
    challenge:
      "Translating physical hardware tactility into a browser UI without relying on heavy native plugins or sluggish DOM updates.",
    solution:
      "Decoupled audio synthesis from React renders using ref-backed analysers and requestAnimationFrame canvas visualizers paired with spring-weighted UI controls.",
    outcome:
      "Featured in creative coding roundups with over 14k organic visits and zero runtime dependencies for the synth core.",
    highlights: [
      "Real-time FFT spectrum & waveform oscilloscope",
      "Shareable URL-encoded synthesizer presets",
      "Zero-jank audio graph decoupled from UI state",
      "Gentle opt-in micro-feedback sound engine",
    ],
  },
];

export const ARTICLES: Article[] = [
  {
    slug: "choreographing-60fps-motion-in-react",
    title: "Choreographing 60fps Motion Without Hurting Core Web Vitals",
    excerpt:
      "Practical patterns for GPU-composited springs, scroll-linked choreography, and respecting reduced-motion preferences across modern Next.js apps.",
    date: "2026-12-18",
    readingTime: "6 min read",
    tags: ["Motion", "Performance", "React"],
    likes: 184,
    views: 6420,
    featured: true,
    blocks: [
      {
        type: "paragraph",
        content:
          "Great interaction design should feel effortless—like turning a machined dial rather than fighting a sluggish webpage. The secret is rarely more animation; it is choosing properties that stay strictly on the compositor thread and reserving big motion for moments that clarify spatial hierarchy.",
      },
      {
        type: "heading",
        content: "Stick to Compositor-Friendly Properties",
      },
      {
        type: "paragraph",
        content:
          "Animating layout properties such as width, height, top, or margin forces the browser to recalculate geometry every single frame. Instead, drive movement exclusively through transform and opacity, and let spring physics handle interruption naturally when users change direction mid-gesture.",
      },
      {
        type: "code",
        language: "tsx",
        content: `const springTransition = {
  type: "spring",
  stiffness: 380,
  damping: 32,
  mass: 0.9,
} as const;

export function RevealCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={springTransition}
    >
      {children}
    </motion.div>
  );
}`,
      },
      {
        type: "callout",
        content:
          "Always wrap your application in a MotionConfig with reducedMotion=\"user\" and offer an explicit preference toggle in your settings drawer for users who prefer calmer interfaces.",
      },
      {
        type: "heading",
        content: "Design a Cohesive Motion Signature",
      },
      {
        type: "checklist",
        content: "Motion engineering checklist before shipping:",
        items: [
          "Pause WebGL loops automatically when scrolled out of view or when tab is hidden.",
          "Limit stagger delays to 40–70ms so lists never feel sluggish to read.",
          "Pair micro-feedback with clear keyboard focus rings and accessible ARIA states.",
          "Verify CLS stays at 0.00 across initial hydration and theme changes.",
        ],
      },
      {
        type: "quote",
        content:
          "Motion earns its place when it explains where an interface came from, confirms an action immediately, or guides attention without shouting.",
      },
    ],
  },
  {
    slug: "design-tokens-multi-theme-architecture",
    title: "Building a Zero-Flicker Multi-Accent Design System in Tailwind v4",
    excerpt:
      "How CSS custom properties, @custom-variant dark, and attribute-scoped accent tokens let users personalize an entire app cleanly at runtime.",
    date: "2026-11-29",
    readingTime: "5 min read",
    tags: ["Design Systems", "Tailwind", "CSS"],
    likes: 142,
    views: 5180,
    featured: true,
    blocks: [
      {
        type: "paragraph",
        content:
          "Mature web apps feel adaptable. Giving users light/dark themes and selectable accent palettes shouldn't require shipping five separate stylesheets or triggering React re-renders across every component in your tree.",
      },
      {
        type: "heading",
        content: "Map Runtime Variables Inside @theme inline",
      },
      {
        type: "paragraph",
        content:
          "By defining semantic variables on :root, overriding them on .dark and [data-accent=\"...\"], and exposing them via Tailwind v4's @theme inline directive, every utility class responds immediately with zero JavaScript overhead.",
      },
      {
        type: "code",
        language: "css",
        content: `@custom-variant dark (&:where(.dark, .dark *));

:root {
  --accent: #6366f1;
  --accent-soft: rgba(99, 102, 241, 0.12);
}

[data-accent="emerald"] {
  --accent: #10b981;
  --accent-soft: rgba(16, 185, 129, 0.14);
}

@theme inline {
  --color-accent: var(--accent);
}`,
      },
      {
        type: "heading",
        content: "Prevent Hydration Mismatches",
      },
      {
        type: "paragraph",
        content:
          "Apply suppressHydrationWarning to the root html element and let next-themes inject the active theme class before first paint. For optional accent customization, store the token name in localStorage and apply the data-accent attribute inside a client provider effect.",
      },
      {
        type: "callout",
        content:
          "Test every accent palette against both light alabaster and deep carbon surfaces using automated WCAG AA contrast checks so badges and links stay legible.",
      },
    ],
  },
  {
    slug: "keyboard-first-command-palettes",
    title: "Why Every Mature Web App Needs a Keyboard-First Command Palette",
    excerpt:
      "Designing a Ctrl+K experience that unifies navigation, instant fuzzy search, live actions, and discoverable shortcuts without modal clutter.",
    date: "2026-11-10",
    readingTime: "4 min read",
    tags: ["UX", "Accessibility", "Architecture"],
    likes: 119,
    views: 4090,
    blocks: [
      {
        type: "paragraph",
        content:
          "Power users rarely want to hunt through nested menus when they already know what they want to do. A thoughtfully built command palette turns your entire site—routes, projects, articles, theme toggles, and contact actions—into an instant launcher.",
      },
      {
        type: "heading",
        content: "Combine Navigation With Real Actions",
      },
      {
        type: "paragraph",
        content:
          "The best palettes go beyond page links. Let visitors toggle dark mode, switch accent colors, jump into a live playground tool, or copy your email address in two keystrokes.",
      },
      {
        type: "checklist",
        content: "Essential keyboard ergonomics:",
        items: [
          "Support both Cmd+K (macOS) and Ctrl+K (Windows/Linux).",
          "Ignore single-key shortcuts while typing inside inputs, textareas, or editable elements.",
          "Wrap arrow-key focus cleanly at the top and bottom of filtered results.",
          "Display clear shortcut badges and group results by intent.",
        ],
      },
      {
        type: "quote",
        content:
          "Speed is a feature you can feel in the very first five seconds on a website.",
      },
    ],
  },
  {
    slug: "progressive-webgl-hero-scenes",
    title: "Progressive WebGL: Making 3D Hero Scenes Fast & Resilient",
    excerpt:
      "A pragmatic blueprint for shipping interactive Three.js experiences that respect GPU budgets, battery life, and older hardware.",
    date: "2026-10-21",
    readingTime: "7 min read",
    tags: ["Three.js", "WebGL", "Performance"],
    likes: 163,
    views: 5830,
    blocks: [
      {
        type: "paragraph",
        content:
          "Adding 3D depth to a flagship hero can instantly elevate a brand, yet sloppy WebGL setups quickly overheat laptops and delay interaction. Treating Three.js as a progressive enhancement keeps both aesthetics and reliability high.",
      },
      {
        type: "heading",
        content: "Cap Pixel Ratio & Dispose Everything",
      },
      {
        type: "paragraph",
        content:
          "Rendering at a 3x or 4x device pixel ratio multiplies fragment work exponentially for almost no perceptible sharpness gain on soft particle fields. Clamping pixel ratio to 2 and disposing geometries, materials, and renderers on unmount eliminates memory leaks across route transitions.",
      },
      {
        type: "code",
        language: "ts",
        content: `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

return () => {
  cancelAnimationFrame(rafId);
  geometry.dispose();
  material.dispose();
  renderer.dispose();
};`,
      },
      {
        type: "callout",
        content:
          "Always wrap renderer creation in a try/catch block so environments without WebGL gracefully display a layered atmospheric gradient instead of crashing.",
      },
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Rare blend of engineering rigor and kinetic craft. Every screen shipped faster than our previous baseline and felt unmistakably intentional.",
    author: "Elena Rostova",
    role: "VP of Product",
    company: "NordicGrid Cloud",
  },
  {
    quote:
      "The token architecture and command palette alone saved our frontend squad months of rework. It set the quality bar for the whole org.",
    author: "Marcus Chen",
    role: "Principal Engineer",
    company: "FinCore Platform",
  },
  {
    quote:
      "Our mobile conversion climbed 28% right after launch—and people still send us screenshots praising how fluid the interactions feel.",
    author: "Sora Takahashi",
    role: "Creative Director",
    company: "Atelier Veloce",
  },
  {
    quote:
      "Thoughtful accessibility, clean API design, and zero drama under tight launch timelines. Exactly the partner you want on a flagship build.",
    author: "Daniel Okafor",
    role: "Founder",
    company: "Kinetik Labs",
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    year: "2025 – Present",
    title: "Principal Full-Stack, Cloud & AI Engineer",
    org: "Prateek Studio",
    summary:
      "Architecting interactive web platforms, quantitative analytics interfaces, multi-cloud IaC blueprints (Terraform / CDK), and MLOps model-serving pipelines.",
    tags: ["Next.js", "Kubernetes", "Terraform", "MLOps"],
  },
  {
    year: "2023 – 2025",
    title: "Staff Platform & Frontend Architect",
    org: "FinCore Platform",
    summary:
      "Led unified token architecture across 4 squads, shipping 52 accessible primitives while standardizing CI/CD, GitOps deployments, and security scanning.",
    tags: ["React", "TypeScript", "ArgoCD", "Accessibility"],
  },
  {
    year: "2021 – 2023",
    title: "Senior Product & Telemetry Engineer",
    org: "NordicGrid Cloud",
    summary:
      "Built real-time observability dashboards processing 400M+ daily spans with WebGL timelines, Prometheus metrics, and keyboard-first query tooling.",
    tags: ["WebGL", "Observability", "Performance"],
  },
  {
    year: "2019 – 2021",
    title: "Frontend & Creative Engineer",
    org: "Studio Meridian",
    summary:
      "Crafted interactive product launches, editorial commerce storefronts, and motion prototypes for early-stage technology startups.",
    tags: ["Motion", "CSS", "Commerce"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: "Interface & Motion",
    description: "Expressive, accessible, compositor-friendly UI engineering.",
    skills: [
      { name: "React 19 & Next.js App Router", level: 98 },
      { name: "TypeScript & Zod Validation", level: 96 },
      { name: "Tailwind CSS v4 & Design Tokens", level: 95 },
      { name: "Framer Motion & Three.js WebGL", level: 92 },
    ],
  },
  {
    name: "Cloud, DevOps & IaC",
    description: "Repeatable multi-cloud delivery with security built in.",
    skills: [
      { name: "Docker, Kubernetes & Helm", level: 93 },
      { name: "Terraform, Terragrunt & CDK", level: 91 },
      { name: "AWS, Azure & GCP Platforms", level: 90 },
      { name: "GitHub Actions, ArgoCD & Trivy", level: 89 },
    ],
  },
  {
    name: "AI, MLOps & Data",
    description: "From experiment tracking to low-latency serving and dashboards.",
    skills: [
      { name: "MLflow, DVC & Model Registry", level: 88 },
      { name: "BentoML, Prefect & Ollama", level: 87 },
      { name: "DuckDB, Analytics & Realtime Charts", level: 92 },
      { name: "Core Web Vitals & Accessibility", level: 95 },
    ],
  },
];

export const FAQS = [
  {
    q: "What kinds of websites and products do you build?",
    a: "Everything from flagship interactive product launches and creator portfolios to high-density SaaS dashboards, design systems, and full-stack Next.js web applications.",
  },
  {
    q: "How do you balance heavy visual interactivity with performance?",
    a: "Every 3D canvas and animation is engineered progressively—capped pixel ratios, compositor-only transforms, IntersectionObserver pausing, and graceful reduced-motion fallbacks.",
  },
  {
    q: "What is your typical project timeline?",
    a: "Focused interactive sites typically take 3–5 weeks. Full design systems or multi-route SaaS apps with APIs and analytics generally range from 6–12 weeks.",
  },
  {
    q: "Do you handle accessibility, SEO, and responsive QA?",
    a: "Yes—semantic HTML, keyboard navigation, WCAG contrast checks, OpenGraph metadata, sitemap/robots configuration, and error/loading states are built in from day one.",
  },
];

export interface AnalyticsRangeData {
  label: string;
  visitors: string;
  visitorsDelta: string;
  engagement: string;
  engagementDelta: string;
  avgSession: string;
  sessionDelta: string;
  conversion: string;
  conversionDelta: string;
  traffic: { period: string; visitors: number; interactions: number }[];
  projectViews: { name: string; views: number; likes: number }[];
  sources: { name: string; value: number; color: string }[];
}

export const ANALYTICS_DATA: Record<"7D" | "30D" | "90D" | "1Y", AnalyticsRangeData> = {
  "7D": {
    label: "Last 7 days",
    visitors: "12.4k",
    visitorsDelta: "+14.2%",
    engagement: "68.4%",
    engagementDelta: "+4.8%",
    avgSession: "3m 42s",
    sessionDelta: "+21s",
    conversion: "4.9%",
    conversionDelta: "+0.7%",
    traffic: [
      { period: "Mon", visitors: 1480, interactions: 4210 },
      { period: "Tue", visitors: 1820, interactions: 5340 },
      { period: "Wed", visitors: 2110, interactions: 6180 },
      { period: "Thu", visitors: 1940, interactions: 5890 },
      { period: "Fri", visitors: 2290, interactions: 6910 },
      { period: "Sat", visitors: 1390, interactions: 3820 },
      { period: "Sun", visitors: 1410, interactions: 4120 },
    ],
    projectViews: [
      { name: "Orbital", views: 3420, likes: 128 },
      { name: "Synapse", views: 2890, likes: 102 },
      { name: "Chronos", views: 2640, likes: 94 },
      { name: "Prism", views: 1980, likes: 71 },
      { name: "Soniq", views: 1470, likes: 56 },
    ],
    sources: [
      { name: "Direct & Bookmarks", value: 38, color: "#6366f1" },
      { name: "Organic Search", value: 29, color: "#06b6d4" },
      { name: "Social & GitHub", value: 23, color: "#10b981" },
      { name: "Referrals", value: 10, color: "#f59e0b" },
    ],
  },
  "30D": {
    label: "Last 30 days",
    visitors: "48.9k",
    visitorsDelta: "+22.6%",
    engagement: "71.2%",
    engagementDelta: "+6.1%",
    avgSession: "4m 05s",
    sessionDelta: "+34s",
    conversion: "5.4%",
    conversionDelta: "+1.1%",
    traffic: [
      { period: "W1", visitors: 9800, interactions: 29400 },
      { period: "W2", visitors: 11400, interactions: 34100 },
      { period: "W3", visitors: 13100, interactions: 40800 },
      { period: "W4", visitors: 14600, interactions: 46200 },
    ],
    projectViews: [
      { name: "Orbital", views: 12400, likes: 412 },
      { name: "Synapse", views: 10100, likes: 358 },
      { name: "Chronos", views: 9200, likes: 311 },
      { name: "Prism", views: 7400, likes: 249 },
      { name: "Soniq", views: 5800, likes: 204 },
    ],
    sources: [
      { name: "Direct & Bookmarks", value: 34, color: "#6366f1" },
      { name: "Organic Search", value: 33, color: "#06b6d4" },
      { name: "Social & GitHub", value: 24, color: "#10b981" },
      { name: "Referrals", value: 9, color: "#f59e0b" },
    ],
  },
  "90D": {
    label: "Last 90 days",
    visitors: "136k",
    visitorsDelta: "+31.4%",
    engagement: "69.8%",
    engagementDelta: "+5.3%",
    avgSession: "3m 54s",
    sessionDelta: "+28s",
    conversion: "5.1%",
    conversionDelta: "+0.9%",
    traffic: [
      { period: "Oct", visitors: 37200, interactions: 108400 },
      { period: "Nov", visitors: 46800, interactions: 141200 },
      { period: "Dec", visitors: 52100, interactions: 164900 },
    ],
    projectViews: [
      { name: "Orbital", views: 34200, likes: 1180 },
      { name: "Synapse", views: 28400, likes: 940 },
      { name: "Chronos", views: 25100, likes: 810 },
      { name: "Prism", views: 19800, likes: 620 },
      { name: "Soniq", views: 16200, likes: 540 },
    ],
    sources: [
      { name: "Direct & Bookmarks", value: 31, color: "#6366f1" },
      { name: "Organic Search", value: 36, color: "#06b6d4" },
      { name: "Social & GitHub", value: 22, color: "#10b981" },
      { name: "Referrals", value: 11, color: "#f59e0b" },
    ],
  },
  "1Y": {
    label: "Last 12 months",
    visitors: "482k",
    visitorsDelta: "+64.8%",
    engagement: "72.6%",
    engagementDelta: "+9.4%",
    avgSession: "4m 18s",
    sessionDelta: "+52s",
    conversion: "5.8%",
    conversionDelta: "+1.7%",
    traffic: [
      { period: "Jan", visitors: 22000, interactions: 61000 },
      { period: "Feb", visitors: 25400, interactions: 72000 },
      { period: "Mar", visitors: 31200, interactions: 91000 },
      { period: "Apr", visitors: 34800, interactions: 102000 },
      { period: "May", visitors: 39100, interactions: 118000 },
      { period: "Jun", visitors: 42300, interactions: 129000 },
      { period: "Jul", visitors: 41800, interactions: 125000 },
      { period: "Aug", visitors: 44600, interactions: 138000 },
      { period: "Sep", visitors: 46900, interactions: 145000 },
      { period: "Oct", visitors: 48200, interactions: 152000 },
      { period: "Nov", visitors: 51400, interactions: 164000 },
      { period: "Dec", visitors: 54300, interactions: 179000 },
    ],
    projectViews: [
      { name: "Orbital", views: 112400, likes: 3820 },
      { name: "Synapse", views: 94100, likes: 3120 },
      { name: "Chronos", views: 83600, likes: 2740 },
      { name: "Prism", views: 69400, likes: 2180 },
      { name: "Soniq", views: 54200, likes: 1840 },
    ],
    sources: [
      { name: "Direct & Bookmarks", value: 29, color: "#6366f1" },
      { name: "Organic Search", value: 38, color: "#06b6d4" },
      { name: "Social & GitHub", value: 21, color: "#10b981" },
      { name: "Referrals", value: 12, color: "#f59e0b" },
    ],
  },
};

export const WEB_VITALS = [
  { metric: "LCP", value: "0.8s", score: 99, target: "< 2.5s" },
  { metric: "INP", value: "42ms", score: 98, target: "< 200ms" },
  { metric: "CLS", value: "0.00", score: 100, target: "< 0.1" },
  { metric: "TTFB", value: "95ms", score: 97, target: "< 800ms" },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Architecture",
    description:
      "Define user goals, information architecture, technical constraints, and a performance budget before opening a blank canvas.",
  },
  {
    step: "02",
    title: "Visual System & Prototyping",
    description:
      "Build living typography, color tokens, and spring-based motion studies directly in the browser so interactions feel right early.",
  },
  {
    step: "03",
    title: "Engineering & Integration",
    description:
      "Ship modular TypeScript components, validated API routes, accessible interactions, and streaming App Router boundaries.",
  },
  {
    step: "04",
    title: "Telemetry, QA & Launch",
    description:
      "Audit Core Web Vitals, contrast ratios, keyboard journeys, SEO metadata, and graceful error/loading states prior to release.",
  },
];
