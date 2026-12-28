import type {
  EngagementModel,
  FeaturePillar,
  IndustryItem,
  ProcessStep,
} from "@/types";

export const WHY_PILLARS: FeaturePillar[] = [
  {
    code: "01",
    icon: "building",
    title: "Enterprise-grade Architecture",
    description: "Modular codebases and normalized data models built for long-term scale and maintainability.",
  },
  {
    code: "02",
    icon: "zap",
    title: "Agile Two-Week Sprints",
    description: "Predictable shipping cadence with staging environments, clear demos, and zero black-box delays.",
  },
  {
    code: "03",
    icon: "messageSquare",
    title: "Transparent Communication",
    description: "Direct access to engineering leads, shared issue boards, and concise weekly status briefs.",
  },
  {
    code: "04",
    icon: "wallet",
    title: "Clear Milestone Pricing",
    description: "Itemized quotes tied to working deliverables—no surprise retainer padding.",
  },
  {
    code: "05",
    icon: "headphones",
    title: "Post-Launch Support",
    description: "Uptime alerting, structured bug fixes, and optional monthly maintenance SLAs.",
  },
  {
    code: "06",
    icon: "users",
    title: "Senior Engineers Directly",
    description: "The engineers who scope your database and APIs are the ones writing the code.",
  },
  {
    code: "07",
    icon: "cloud",
    title: "Cloud Cost Discipline",
    description: "Azure and AWS setups sized for real traffic with automated backups and cost reviews.",
  },
  {
    code: "08",
    icon: "shield",
    title: "Security by Default",
    description: "OWASP Top-10 controls, encrypted secrets, role-based permissions, and NDA/IP protection.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    summary: "Align business objectives, operational constraints, user roles, and measurable KPIs.",
    artifact: "Discovery Brief",
  },
  {
    number: "02",
    title: "Requirements",
    summary: "Document functional scope, edge cases, integrations, and non-functional SLAs.",
    artifact: "Scope Spec",
  },
  {
    number: "03",
    title: "UI / UX Design",
    summary: "Structure information architecture, component tokens, and clickable user flows.",
    artifact: "System & Prototype",
  },
  {
    number: "04",
    title: "Architecture",
    summary: "Finalize database schemas, API contracts, security model, and cloud blueprint.",
    artifact: "Tech Blueprint",
  },
  {
    number: "05",
    title: "Development",
    summary: "Execute two-week agile sprints with automated builds and live staging previews.",
    artifact: "Sprint Increments",
  },
  {
    number: "06",
    title: "Testing & QA",
    summary: "Validate functional flows, cross-device behavior, performance, and security posture.",
    artifact: "QA Sign-Off",
  },
  {
    number: "07",
    title: "Deployment",
    summary: "Zero-downtime CI/CD cutover with telemetry, alerts, and clean data migration.",
    artifact: "Production Release",
  },
  {
    number: "08",
    title: "Maintenance",
    summary: "90-day warranty, continuous monitoring, security patching, and roadmap iteration.",
    artifact: "SLA & Telemetry",
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: "fixed-price",
    tag: "Fixed Scope",
    title: "Fixed-Price Project",
    summary: "Ideal for clearly scoped platforms, websites, and defined product releases.",
    idealFor: "Corporate websites, phase-1 ERPs, defined mobile apps",
    points: [
      "Locked scope, timeline & budget",
      "Milestone-linked payment schedule",
      "Weekly staging demos",
      "90-day post-launch warranty",
    ],
  },
  {
    id: "dedicated-team",
    tag: "Recommended",
    title: "Dedicated team",
    summary: "A senior cross-functional team operating seamlessly as an extension of your org.",
    featured: true,
    idealFor: "Multi-release SaaS products, ongoing platform roadmaps",
    points: [
      "Full-time dedicated engineers",
      "Predictable monthly retainer",
      "Shared Slack, Git & sprint boards",
      "Scale capacity up or down cleanly",
    ],
  },
  {
    id: "time-material",
    tag: "Flexible",
    title: "Time & Material",
    summary: "Pay only for utilized engineering hours — suited for evolving discovery and audits.",
    idealFor: "Cloud migrations, technical audits, evolving R&D sprints",
    points: [
      "Transparent hourly billing",
      "Weekly utilization & commit logs",
      "Rapid priority pivots",
      "Senior-only engineering access",
    ],
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "retail",
    name: "Retail & E-Commerce",
    icon: "shoppingBag",
    focus: "Multi-store POS, cloud ERP, D2C checkout & inventory sync",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    icon: "heartPulse",
    focus: "Clinic operations, patient scheduling, billing & analytics",
  },
  {
    id: "education",
    name: "Education",
    icon: "graduationCap",
    focus: "Multi-branch school ERPs, attendance, fees & results",
  },
  {
    id: "finance",
    name: "Finance & Fintech",
    icon: "landmark",
    focus: "Audit-ready ledgers, billing pipelines & role governance",
  },
  {
    id: "logistics",
    name: "Logistics",
    icon: "truck",
    focus: "Dispatch tracking, warehouse stock & field mobile apps",
  },
  {
    id: "real-estate",
    name: "Real Estate",
    icon: "building",
    focus: "Lead CRM pipelines, property portals & client follow-ups",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    icon: "factory",
    focus: "Procurement, bill-of-materials & operational reporting",
  },
  {
    id: "media-saas",
    name: "Media & SaaS",
    icon: "radio",
    focus: "Subscription platforms, analytics & audience growth",
  },
];

export const COMPANY_VALUES = [
  {
    code: "01",
    icon: "target" as const,
    title: "Mission",
    description:
      "Build reliable, maintainable software and cloud systems that cut manual work and scale cleanly.",
  },
  {
    code: "02",
    icon: "eye" as const,
    title: "Vision",
    description:
      "Be the engineering partner businesses stay with across every stage of product and operational growth.",
  },
  {
    code: "03",
    icon: "heart" as const,
    title: "Core Values",
    description: "Direct communication · Clean architecture · Full client ownership · Measurable results.",
  },
];

export const TRUST_GUARANTEES: string[] = [
  "Senior engineers staffed directly from discovery through launch",
  "Fixed-scope, milestone-based pricing with zero hidden fees",
  "100% ownership of source code, cloud accounts, and business data",
  "Mutual NDAs, OWASP security controls, and a 90-day post-launch warranty",
];
