/**
 * Editable Sample Company Profile
 * ---------------------------------------------------------------------------
 * All brand details, metrics, case studies, and contact information below are
 * clearly marked editable sample content so you can replace them with your
 * organization's verified details in one place.
 */

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const SITE_CONFIG = {
  brandName: "Vektor Labs",
  legalName: "Vektor Labs (Editable Sample Profile)",
  tagline: "Precision Digital Systems & Spatial Engineering",
  domain: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vektorlabs.example",
  sampleNotice:
    "Editable sample profile: replace brand data, metrics, and contact details in src/config/company.ts before public launch.",
  email: "hello@vektorlabs.example",
  phone: "+1 (555) 014-8920",
  responseSla: "Typical response within 1 business day",
  locations: [
    { city: "Zurich", region: "CH · Sample HQ", address: "Bahnhofstrasse 42 (Sample)" },
    { city: "San Francisco", region: "US · Studio", address: "548 Market Street (Sample)" },
    { city: "Singapore", region: "SG · APAC Hub", address: "10 Marina Boulevard (Sample)" },
  ],
  social: [
    { label: "GitHub", handle: "@vektorlabs-sample", href: "#contact" },
    { label: "LinkedIn", handle: "/company/vektorlabs-sample", href: "#contact" },
    { label: "X / Twitter", handle: "@vektor_sample", href: "#contact" },
  ],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_METRICS = [
  { value: "99.98%", label: "Target Uptime Architecture", note: "Sample SLA" },
  { value: "3.4×", label: "Faster Release Velocity", note: "Sample Avg" },
  { value: "42+", label: "Blueprint Deployments", note: "Sample Count" },
] as const;

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  icon: "cpu" | "cloud" | "box" | "database" | "shield";
  summary: string;
  problemSolved: string;
  advantage: string;
  deliverables: string[];
  formValue: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "ai-systems",
    index: "01",
    title: "AI Systems & Automation",
    icon: "cpu",
    summary:
      "Production-grade decision engines, internal copilots, and workflow orchestration tailored to regulated operations.",
    problemSolved:
      "Eliminates brittle manual triage and siloed spreadsheets by turning institutional knowledge into auditable, low-latency workflows.",
    advantage: "Deterministic guardrails, evaluation suites, and full data sovereignty.",
    deliverables: ["RAG & Agent Pipelines", "Model Evaluation Harness", "Observability Dashboards"],
    formValue: "AI Systems & Automation",
  },
  {
    id: "cloud-platforms",
    index: "02",
    title: "Cloud & Platform Engineering",
    icon: "cloud",
    summary:
      "Resilient multi-region cloud foundations, zero-downtime deployment pipelines, and cost-governed compute fabrics.",
    problemSolved:
      "Stops runaway infrastructure spend and fragile releases that slow product teams down during critical growth cycles.",
    advantage: "Infrastructure-as-code blueprints engineered for SOC 2 readiness from day one.",
    deliverables: ["Multi-Region Kubernetes", "CI/CD & GitOps Pipelines", "FinOps Telemetry"],
    formValue: "Cloud & Platform Engineering",
  },
  {
    id: "spatial-web",
    index: "03",
    title: "Spatial 3D & Interactive Web",
    icon: "box",
    summary:
      "Hardware-accelerated WebGL product showcases, digital twins, and flagship brand experiences that convert.",
    problemSolved:
      "Transforms abstract technical offerings into tangible, tactile experiences decision-makers grasp in seconds.",
    advantage: "60 FPS custom shaders paired with graceful fallbacks and Lighthouse-first budgets.",
    deliverables: ["Real-Time Three.js Scenes", "Interactive Product Twins", "Design System Architecture"],
    formValue: "Spatial 3D & Interactive Web",
  },
  {
    id: "data-architecture",
    index: "04",
    title: "Enterprise Data Architecture",
    icon: "database",
    summary:
      "Unified streaming pipelines, semantic metrics layers, and executive command centers built on clean governance.",
    problemSolved:
      "Replaces conflicting boardroom reports with a single real-time operational truth across finance, ops, and product.",
    advantage: "Sub-second analytical slices with end-to-end lineage and access control.",
    deliverables: ["Event-Driven Pipelines", "Executive Command UI", "Role-Based Access Control"],
    formValue: "Enterprise Data Architecture",
  },
  {
    id: "advisory",
    index: "05",
    title: "Advisory & Technical Audit",
    icon: "shield",
    summary:
      "Architectural due diligence, performance diagnostics, and executive roadmaps for complex transformations.",
    problemSolved:
      "De-risks high-stakes replatforming investments before engineering capital is committed.",
    advantage: "Senior principal engineers embed directly with your leadership — zero junior handoffs.",
    deliverables: ["Architecture Scorecard", "Latency & Security Audit", "90-Day Execution Roadmap"],
    formValue: "Advisory & Technical Audit",
  },
];

export const COMPETITIVE_ADVANTAGES = [
  {
    metric: "Principal-Led",
    title: "Direct Senior Execution",
    description:
      "Every engagement is architected and shipped by senior systems engineers, product designers, and security leads.",
  },
  {
    metric: "Zero Lock-In",
    title: "You Own Every Blueprint",
    description:
      "Clean, documented TypeScript, Terraform, and model pipelines delivered inside your own repositories and cloud accounts.",
  },
  {
    metric: "Measured ROI",
    title: "Outcome-Anchored Milestones",
    description:
      "Every sprint is tied to observable KPIs — latency reduction, conversion lift, unit compute cost, or deployment frequency.",
  },
  {
    metric: "Security First",
    title: "Hardened by Default",
    description:
      "Strict validation, least-privilege IAM, encryption in transit, and audit trails are built in rather than bolted on later.",
  },
] as const;

export const ABOUT_PILLARS = [
  {
    key: "vision",
    label: "Vision",
    headline: "Make complex enterprise software feel as effortless as precision industrial design.",
    body: "We envision a future where high-reliability engineering and calm, futuristic interfaces coexist — empowering teams to act on clarity instead of clutter.",
  },
  {
    key: "mission",
    label: "Mission",
    headline: "Design, engineer, and transfer durable digital infrastructure that compounds advantage.",
    body: "We partner with ambitious founders and enterprise technology leaders to solve high-leverage bottlenecks in AI, cloud reliability, data visibility, and interactive web presence.",
  },
  {
    key: "values",
    label: "Core Values",
    headline: "Craft, radical clarity, verifiable security, and intellectual honesty.",
    body: "We favor measurable systems over buzzwords, transparent tradeoffs over hype, and clean maintainable code that internal teams genuinely enjoy operating.",
  },
  {
    key: "objectives",
    label: "Objectives",
    headline: "Three measurable priorities guiding every sample client engagement.",
    body: "1) Compress concept-to-production timelines without sacrificing rigor. 2) Maintain sub-second interaction latency across web and data surfaces. 3) Leave every client stronger through documentation and enablement.",
  },
] as const;

export interface ProjectCaseStudy {
  id: string;
  category: "AI & Data" | "Cloud Platforms" | "Spatial 3D" | "Enterprise Systems";
  title: string;
  sector: string;
  year: string;
  image: string;
  imageAlt: string;
  summary: string;
  headlineMetric: string;
  headlineLabel: string;
  challenge: string;
  architecture: string;
  outcomes: string[];
  stack: string[];
  timeline: string;
  engagementNote: string;
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "atlas-edge",
    category: "Cloud Platforms",
    title: "Atlas Edge Compute Fabric",
    sector: "Industrial Infrastructure (Sample Case)",
    year: "2026",
    image: `${BASE_PATH}/images/project-atlas.jpg`,
    imageAlt: "Dark anodized modular edge-compute hardware cluster with subtle electric blue optical fiber illumination",
    summary:
      "Multi-region telemetry and zero-downtime orchestration console for distributed edge nodes.",
    headlineMetric: "-41%",
    headlineLabel: "Tail Latency Reduction (Sample)",
    challenge:
      "A distributed hardware operator struggled with fragmented monitoring across regional edge clusters, resulting in delayed incident response and unpredictable bandwidth costs.",
    architecture:
      "Engineered a streaming ingestion backbone paired with an obsidian real-time command dashboard, automated canary rollouts, and deterministic alerting policies.",
    outcomes: [
      "Consolidated 14 regional dashboards into one unified command interface (sample benchmark).",
      "Reduced p99 telemetry ingestion latency by 41% across simulated load bursts.",
      "Cut idle compute spend through automated right-sizing schedules.",
    ],
    stack: ["Next.js", "TypeScript", "Kubernetes", "OpenTelemetry", "PostgreSQL"],
    timeline: "14 Weeks (Sample)",
    engagementNote: "Editable sample case study illustrating typical platform engineering scope.",
  },
  {
    id: "meridian-prism",
    category: "Spatial 3D",
    title: "Meridian Neural Product Stage",
    sector: "Deep Tech & Photonics (Sample Case)",
    year: "2026",
    image: `${BASE_PATH}/images/project-meridian.jpg`,
    imageAlt: "Floating optical glass prism sculpture casting subtle electric blue caustics over a charcoal slate plinth",
    summary:
      "Interactive WebGL launch flagship and guided architecture explorer for enterprise buyers.",
    headlineMetric: "+64%",
    headlineLabel: "Demo Request Conversion (Sample)",
    challenge:
      "Technical sales cycles stalled because complex optical networking architectures could not be communicated clearly through static PDF decks.",
    architecture:
      "Built a custom Three.js WebGL interactive prism with adaptive DPR scaling, smooth scroll choreography, and instant consultation routing integrated directly into CRM webhooks.",
    outcomes: [
      "Maintained smooth 60 FPS rendering on modern desktop and mobile GPUs.",
      "Delivered a 64% lift in qualified consultation requests in sample A/B benchmarks.",
      "Achieved near-instant First Contentful Paint via lazy-loaded WebGL hydration.",
    ],
    stack: ["Three.js", "React 19", "Framer Motion", "Tailwind CSS", "Zod"],
    timeline: "8 Weeks (Sample)",
    engagementNote: "Editable sample case study illustrating spatial web and conversion design.",
  },
  {
    id: "helios-vault",
    category: "AI & Data",
    title: "Helios Decision Intelligence",
    sector: "Financial Operations (Sample Case)",
    year: "2025",
    image: `${BASE_PATH}/images/project-helios.jpg`,
    imageAlt: "Minimalist matte-black architectural data center corridor with thin electric blue linear lighting",
    summary:
      "Executive revenue command center combining deterministic analytics with grounded AI briefings.",
    headlineMetric: "99.98%",
    headlineLabel: "Pipeline Accuracy (Sample)",
    challenge:
      "Finance leadership waited up to 11 days post-close to reconcile spending trends, customer invoices, and seasonal variance across disconnected tools.",
    architecture:
      "Designed a unified semantic metrics layer powering live variance charts, segmented payment-score health bars, and auditable natural-language summary queries.",
    outcomes: [
      "Compressed monthly variance reporting from days to real-time self-service views.",
      "Flagged anomalous billing patterns prior to settlement with full citation trails.",
      "Enabled role-scoped views for finance, engineering, and executive leadership.",
    ],
    stack: ["TypeScript", "Next.js API", "pgvector", "Redis", "Tailwind CSS"],
    timeline: "12 Weeks (Sample)",
    engagementNote: "Editable sample case study illustrating enterprise analytics & AI governance.",
  },
  {
    id: "kestrel-optics",
    category: "Enterprise Systems",
    title: "Kestrel Autonomous Fleet Portal",
    sector: "Robotics & Field Ops (Sample Case)",
    year: "2025",
    image: `${BASE_PATH}/images/project-kestrel.jpg`,
    imageAlt: "Machined carbon-fiber autonomous spatial sensor array resting on a dark charcoal plinth",
    summary:
      "Mission-planning workspace, firmware governance, and maintenance forecasting suite.",
    headlineMetric: "3.1×",
    headlineLabel: "Inspection Throughput (Sample)",
    challenge:
      "Field engineers lacked a unified scheduling and diagnostic interface to coordinate hardware inspections across dispersed sites.",
    architecture:
      "Delivered a keyboard-first operational portal featuring live schedule heatmaps, hardware health diagnostics, and offline-resilient inspection logs.",
    outcomes: [
      "Streamlined pre-flight checks into a 90-second guided workflow (sample metric).",
      "Eliminated spreadsheet drift with immutable audit logs and typed API contracts.",
      "Reduced unplanned downtime via proactive sensor calibration reminders.",
    ],
    stack: ["React", "Next.js", "GraphQL", "PostgreSQL", "Docker"],
    timeline: "16 Weeks (Sample)",
    engagementNote: "Editable sample case study illustrating industrial software design.",
  },
];

export const ACHIEVEMENT_STATS = [
  { value: 42, suffix: "+", label: "Reference Architectures", note: "Sample" },
  { value: 98, suffix: "%", label: "On-Schedule Delivery", note: "Sample" },
  { value: 18, suffix: "ms", label: "Median Edge API Latency", note: "Sample" },
  { value: 12, suffix: "+", label: "Industries Modeled", note: "Sample" },
] as const;

export const CLIENT_SUCCESS_PROFILES = [
  {
    tag: "FinTech Infrastructure · Sample Profile",
    headline: "Unified executive reporting across 6 regional ledgers",
    outcome: "Cut manual reconciliation workload by ~18 hours per week with real-time anomaly alerts.",
    metric: "18 hrs/wk saved",
  },
  {
    tag: "Industrial Robotics · Sample Profile",
    headline: "Interactive 3D digital twin for enterprise buyer briefings",
    outcome: "Replaced multi-hour slide walkthroughs with a live browser simulation accessible on any tablet.",
    metric: "2.4× faster sign-off",
  },
  {
    tag: "Cloud Security SaaS · Sample Profile",
    headline: "Hardened multi-region platform ready for enterprise audits",
    outcome: "Automated CI/CD security gates, typed API validation, and transparent SLA dashboards.",
    metric: "Zero P1 incidents",
  },
] as const;

export const DASHBOARD_PREVIEW_DATA = {
  revenueSeries: {
    Weekly: {
      total: "$ 28,165",
      delta: "+8.3%",
      compare: "vs 24,280 last period",
      activeDefault: 2,
      bars: [
        { label: "Mon", value: 4200, pct: 68, delta: "+4%" },
        { label: "Tue", value: 3180, pct: 52, delta: "+2%" },
        { label: "Wed", value: 5120, pct: 84, delta: "+12%" },
        { label: "Thu", value: 4650, pct: 76, delta: "+7%" },
        { label: "Fri", value: 3890, pct: 63, delta: "+5%" },
        { label: "Sat", value: 2450, pct: 41, delta: "-3%" },
        { label: "Sun", value: 4675, pct: 74, delta: "+9%" },
      ],
    },
    Monthly: {
      total: "$ 118,420",
      delta: "+11.4%",
      compare: "vs 106,300 last month",
      activeDefault: 3,
      bars: [
        { label: "W1", value: 24100, pct: 62, delta: "+6%" },
        { label: "W2", value: 21800, pct: 56, delta: "+3%" },
        { label: "W3", value: 27900, pct: 74, delta: "+9%" },
        { label: "W4", value: 33420, pct: 88, delta: "+14%" },
        { label: "W5", value: 11200, pct: 34, delta: "+1%" },
      ],
    },
    Yearly: {
      total: "$ 342,980",
      delta: "+18.6%",
      compare: "vs 289,190 prior cycle",
      activeDefault: 2,
      bars: [
        { label: "Jul", value: 4920, pct: 78, delta: "+6%" },
        { label: "Aug", value: 3680, pct: 58, delta: "+2%" },
        { label: "Sep", value: 4410, pct: 72, delta: "+12%" },
        { label: "Oct", value: 5450, pct: 86, delta: "+15%" },
        { label: "Nov", value: 2980, pct: 49, delta: "-2%" },
        { label: "Dec", value: 5890, pct: 92, delta: "+19%" },
        { label: "Jan", value: 2520, pct: 42, delta: "+1%" },
        { label: "Feb", value: 5140, pct: 81, delta: "+11%" },
        { label: "Mar", value: 4590, pct: 73, delta: "+8%" },
        { label: "Apr", value: 5720, pct: 89, delta: "+16%" },
        { label: "May", value: 2740, pct: 45, delta: "+3%" },
        { label: "Jun", value: 4610, pct: 74, delta: "+9%" },
      ],
    },
    Range: {
      total: "$ 64,890",
      delta: "+9.7%",
      compare: "custom Q1–Q2 sample window",
      activeDefault: 4,
      bars: [
        { label: "P1", value: 8900, pct: 55, delta: "+4%" },
        { label: "P2", value: 11200, pct: 68, delta: "+7%" },
        { label: "P3", value: 9800, pct: 61, delta: "+2%" },
        { label: "P4", value: 12100, pct: 74, delta: "+8%" },
        { label: "P5", value: 14450, pct: 90, delta: "+13%" },
        { label: "P6", value: 8440, pct: 52, delta: "+5%" },
      ],
    },
  },
  spending: {
    "Last 30 Days": {
      total: "$28,165",
      segments: [
        { name: "Cloud Compute", amount: 7420, pct: 26, color: "#fb923c" },
        { name: "AI Inference", amount: 5240, pct: 19, color: "#34d399" },
        { name: "Design Systems", amount: 4860, pct: 17, color: "#facc15" },
        { name: "Security & Ops", amount: 4510, pct: 16, color: "#639bff" },
        { name: "Network & Edge", amount: 3480, pct: 12, color: "#a78bfa" },
        { name: "Other", amount: 2655, pct: 10, color: "#3f3f46" },
      ],
    },
    "Last Quarter": {
      total: "$84,510",
      segments: [
        { name: "Cloud Compute", amount: 23660, pct: 28, color: "#fb923c" },
        { name: "AI Inference", amount: 16900, pct: 20, color: "#34d399" },
        { name: "Design Systems", amount: 13520, pct: 16, color: "#facc15" },
        { name: "Security & Ops", amount: 14370, pct: 17, color: "#639bff" },
        { name: "Network & Edge", amount: 10140, pct: 12, color: "#a78bfa" },
        { name: "Other", amount: 5920, pct: 7, color: "#3f3f46" },
      ],
    },
    "Full Year": {
      total: "$342,980",
      segments: [
        { name: "Cloud Compute", amount: 96030, pct: 28, color: "#fb923c" },
        { name: "AI Inference", amount: 72020, pct: 21, color: "#34d399" },
        { name: "Design Systems", amount: 51450, pct: 15, color: "#facc15" },
        { name: "Security & Ops", amount: 54880, pct: 16, color: "#639bff" },
        { name: "Network & Edge", amount: 41160, pct: 12, color: "#a78bfa" },
        { name: "Other", amount: 27440, pct: 8, color: "#3f3f46" },
      ],
    },
  },
  invoices: [
    { id: "INV-401", date: "Aug 9", due: "in 1 week", status: "Unpaid" as const, client: "Northstar Logistics (Sample)", amount: "$1,300.00" },
    { id: "INV-402", date: "Aug 24", due: "in 2 weeks", status: "Paid" as const, client: "Helix Robotics (Sample)", amount: "$4,200.00" },
    { id: "INV-403", date: "Sep 9", due: "in 1 month", status: "Pending" as const, client: "Vanguard Grid (Sample)", amount: "$2,080.00" },
    { id: "INV-404", date: "Sep 18", due: "in 5 weeks", status: "Paid" as const, client: "Kestrel Systems (Sample)", amount: "$6,450.00" },
  ],
} as const;
