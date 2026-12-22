import type { ServiceItem, ServicePillar } from "@/types";

export const SERVICE_PILLARS: {
  id: ServicePillar;
  code: string;
  title: string;
  description: string;
}[] = [
  {
    id: "Engineering",
    code: "01",
    title: "Software & Product Engineering",
    description:
      "Core operational software, multi-tenant SaaS products, enterprise web platforms, and cross-platform mobile applications.",
  },
  {
    id: "Cloud & AI",
    code: "02",
    title: "Cloud Infrastructure & Applied AI",
    description:
      "Resilient Azure and AWS foundations, automated CI/CD pipelines, LLM workflows, and executive business intelligence.",
  },
  {
    id: "Design & Growth",
    code: "03",
    title: "Product Design & Digital Growth",
    description:
      "Research-led product interfaces paired with measurable SEO, paid acquisition, and conversion-focused lead funnels.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "custom-software",
    code: "SRV-01",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    pillar: "Engineering",
    icon: "code",
    tagline: "Tailored ERP, CRM, HRMS, and workflow systems engineered around your exact operations.",
    summary:
      "We replace fragmented spreadsheets and rigid off-the-shelf tools with secure, modular enterprise software built for your internal rules, billing flows, and multi-branch reporting.",
    idealFor: "Growing SMEs, multi-branch retail, clinics, schools, and logistics operators.",
    timelineEstimate: "8 – 20 weeks (phased rollout)",
    engagementFit: "Fixed-Price Project or Dedicated Team",
    highlights: ["ERP & CRM", "HRMS & Payroll", "POS & Inventory", "Workflow Automation"],
    deliverables: [
      {
        title: "Enterprise Resource Planning (ERP)",
        description:
          "Unified modules for inventory, procurement, billing, multi-warehouse stock control, and financial reconciliation.",
      },
      {
        title: "Custom CRM & Sales Pipelines",
        description:
          "Lead capture, follow-up automation, role-based deal stages, and real-time conversion reporting.",
      },
      {
        title: "HRMS, Attendance & Payroll",
        description:
          "Shift rules, leave workflows, statutory deductions, payslip generation, and employee self-service portals.",
      },
      {
        title: "Legacy System Modernization",
        description:
          "Clean data migration and incremental re-architecture from desktop or aging tools to modern cloud web apps.",
      },
    ],
    capabilities: [
      "Domain modeling & relational schema design",
      "Role-based access control (RBAC) & full audit trails",
      "REST & GraphQL API integration with GST, payment & logistics providers",
      "Automated PDF invoicing, barcode/POS support & Excel exports",
      "90-day post-launch warranty & complete source code ownership",
    ],
    techStack: [".NET", "ASP.NET Core", "Node.js", "React", "SQL Server", "PostgreSQL", "Redis"],
    workflow: [
      {
        step: "01",
        title: "Operational Audit",
        detail: "Map existing spreadsheets, bottlenecks, permissions, and reporting rules.",
      },
      {
        step: "02",
        title: "Domain Architecture",
        detail: "Finalize database entities, API boundaries, and phased milestone plan.",
      },
      {
        step: "03",
        title: "Iterative Sprints",
        detail: "Two-week builds with staging demos directly with department leads.",
      },
      {
        step: "04",
        title: "Data Cutover & Training",
        detail: "Clean migration, staff onboarding, and zero-downtime go-live.",
      },
    ],
    relatedCaseStudySlug: "retail-erp-platform",
    faqIds: ["faq-1", "faq-2", "faq-9", "faq-13", "faq-15"],
  },
  {
    slug: "saas-development",
    code: "SRV-02",
    title: "SaaS Product Development",
    shortTitle: "SaaS Development",
    pillar: "Engineering",
    icon: "layers",
    tagline: "Multi-tenant SaaS architectures built for subscription revenue, security, and rapid iteration.",
    summary:
      "From v1 MVP validation to enterprise tenant isolation, we engineer SaaS platforms with clean onboarding, metered or tiered billing, SSO, and usage telemetry.",
    idealFor: "Founders launching B2B/B2C SaaS products and companies productizing internal platforms.",
    timelineEstimate: "8 – 14 weeks for v1 MVP",
    engagementFit: "Dedicated Team or Milestone Fixed-Scope",
    highlights: ["Multi-tenant architecture", "Stripe & Razorpay billing", "SSO & RBAC", "Product analytics"],
    deliverables: [
      {
        title: "Multi-Tenant Data Isolation",
        description:
          "Tenant-scoped schemas or row-level security with custom domains, workspace invites, and role matrices.",
      },
      {
        title: "Subscription & Usage Billing",
        description:
          "Stripe and Razorpay webhooks, plan upgrades/downgrades, proration, dunning, and tax-ready invoices.",
      },
      {
        title: "Enterprise Identity & Access",
        description:
          "OAuth, SAML/SSO readiness, API keys for customers, and granular workspace permissions.",
      },
      {
        title: "Admin Console & Telemetry",
        description:
          "Feature flags, tenant health dashboards, MRR/churn indicators, and support impersonation with audit logs.",
      },
    ],
    capabilities: [
      "Zero-to-one MVP scoping focused on core customer value",
      "Tenant-safe caching, background job queues & webhook retries",
      "Self-serve onboarding & trial-to-paid conversion flows",
      "Automated test suites covering billing & authorization edge cases",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Redis", "AWS / Azure"],
    workflow: [
      {
        step: "01",
        title: "Product Framing",
        detail: "Define tenant model, pricing tiers, and critical v1 user journeys.",
      },
      {
        step: "02",
        title: "Core Platform Core",
        detail: "Auth, tenant isolation, billing integration, and foundational APIs.",
      },
      {
        step: "03",
        title: "Feature Velocity",
        detail: "Weekly releases to staging with real-user feedback loops.",
      },
      {
        step: "04",
        title: "Production Hardening",
        detail: "Load testing, security review, observability, and launch readiness.",
      },
    ],
    relatedCaseStudySlug: "sales-crm-platform",
    faqIds: ["faq-2", "faq-10", "faq-11", "faq-17", "faq-22"],
  },
  {
    slug: "web-development",
    code: "SRV-03",
    title: "Web Development",
    shortTitle: "Web Development",
    pillar: "Engineering",
    icon: "globe",
    tagline: "High-speed corporate web apps, client portals, e-commerce stores, and operational dashboards.",
    summary:
      "We build responsive, accessible, SEO-ready web properties and browser-based applications engineered for sub-second interaction, clean maintainability, and measurable conversions.",
    idealFor: "Brands upgrading digital presence, D2C merchants, and B2B portal operators.",
    timelineEstimate: "2 – 8 weeks",
    engagementFit: "Fixed-Price Project",
    highlights: ["Corporate & portals", "E-Commerce", "PWAs & dashboards", "Core Web Vitals"],
    deliverables: [
      {
        title: "Corporate Web Applications",
        description:
          "Multi-page brand and product web apps engineered with semantic HTML, fast routing, and CMS or data separation.",
      },
      {
        title: "D2C & B2B E-Commerce",
        description:
          "Custom storefronts with Razorpay/Stripe checkout, real-time inventory sync, shipping labels, and order tracking.",
      },
      {
        title: "Customer & Partner Portals",
        description:
          "Authenticated self-service web portals for order history, ticket tracking, document exchange, and invoicing.",
      },
      {
        title: "Executive & Admin Dashboards",
        description:
          "Data-dense, filterable web interfaces with keyboard-friendly tables, exports, and real-time KPI views.",
      },
    ],
    capabilities: [
      "95+ Lighthouse performance & Core Web Vitals optimization",
      "Technical SEO markup, Open Graph, schema.org JSON-LD & sitemaps",
      "WCAG-aligned keyboard navigation & responsive breakpoints",
      "Headless CMS, payment gateway & CRM form integrations",
    ],
    techStack: ["React", "Next.js", "Angular", "TypeScript", "Tailwind CSS", "Node.js", "ASP.NET Core"],
    workflow: [
      {
        step: "01",
        title: "Information Architecture",
        detail: "Organize routes, conversion paths, and content hierarchy.",
      },
      {
        step: "02",
        title: "Component System",
        detail: "Build reusable UI primitives and responsive page layouts.",
      },
      {
        step: "03",
        title: "Integrations & QA",
        detail: "Wire forms, payments, analytics, and cross-browser testing.",
      },
      {
        step: "04",
        title: "SEO & Launch",
        detail: "Verify redirects, metadata, sitemap, and production telemetry.",
      },
    ],
    relatedCaseStudySlug: "d2c-ecommerce-website",
    faqIds: ["faq-2", "faq-14", "faq-16", "faq-27", "faq-30"],
  },
  {
    slug: "mobile-apps",
    code: "SRV-04",
    title: "Mobile Application Development",
    shortTitle: "Mobile Apps",
    pillar: "Engineering",
    icon: "smartphone",
    tagline: "Native-feel Android and iOS applications engineered with Flutter and React Native.",
    summary:
      "We ship reliable mobile products with offline resilience, biometric auth, push notifications, and seamless synchronization with your web and ERP backends.",
    idealFor: "Field operations teams, consumer apps, clinic & school portals, and D2C brands.",
    timelineEstimate: "6 – 14 weeks",
    engagementFit: "Fixed-Price Project or Dedicated Team",
    highlights: ["Android & iOS", "Flutter", "React Native", "App Store launch"],
    deliverables: [
      {
        title: "Cross-Platform Mobile Apps",
        description:
          "Single-codebase iOS and Android apps built cleanly in Flutter or React Native without compromising responsiveness.",
      },
      {
        title: "Offline-First Field Apps",
        description:
          "Local queue persistence and conflict-safe sync for delivery, inspection, and sales teams in low-connectivity zones.",
      },
      {
        title: "Backend & Push Infrastructure",
        description:
          "Secure token auth, deep linking, Firebase/APNs notifications, and real-time API orchestration.",
      },
      {
        title: "Store Compliance & Release",
        description:
          "End-to-end Google Play Console and Apple App Store review preparation, screenshots, and release pipelines.",
      },
    ],
    capabilities: [
      "60fps animations and platform-idiomatic navigation patterns",
      "Payment gateways, QR/barcode scanning, maps & geolocation",
      "Crash reporting, release health monitoring & OTA updates",
      "Automated CI builds via Fastlane / GitHub Actions",
    ],
    techStack: ["Flutter", "React Native", "TypeScript", "Dart", "REST / GraphQL", "Firebase"],
    workflow: [
      {
        step: "01",
        title: "Mobile Flows",
        detail: "Map offline states, permissions, notifications, and device targets.",
      },
      {
        step: "02",
        title: "Interactive Prototype",
        detail: "Validate gestures and core screens before full implementation.",
      },
      {
        step: "03",
        title: "App & API Builds",
        detail: "Parallel mobile UI and backend endpoint delivery with TestFlight/APK drops.",
      },
      {
        step: "04",
        title: "Store Submission",
        detail: "Device matrix QA, privacy disclosures, and store publication.",
      },
    ],
    relatedCaseStudySlug: "healthcare-management-system",
    faqIds: ["faq-2", "faq-16", "faq-17", "faq-18", "faq-31"],
  },
  {
    slug: "cloud-devops",
    code: "SRV-05",
    title: "Cloud Solutions & DevOps",
    shortTitle: "Cloud & DevOps",
    pillar: "Cloud & AI",
    icon: "cloud",
    tagline: "Resilient Azure and AWS architectures, container orchestration, CI/CD, and FinOps cost control.",
    summary:
      "We modernize deployments from manual server setups into reproducible infrastructure-as-code with zero-downtime releases, automated observability, and predictable cloud bills.",
    idealFor: "Teams migrating on-prem workloads, scaling SaaS reliability, or cutting cloud waste.",
    timelineEstimate: "2 – 10 weeks",
    engagementFit: "Fixed-Scope Migration or Monthly Retainer",
    highlights: ["Azure & AWS", "Docker & Kubernetes", "CI/CD pipelines", "Monitoring & FinOps"],
    deliverables: [
      {
        title: "Cloud Migration & Re-Architecture",
        description:
          "Structured assessment, lift-and-shift or cloud-native refactoring to Microsoft Azure or AWS.",
      },
      {
        title: "CI/CD Release Automation",
        description:
          "GitHub Actions and Azure DevOps pipelines with automated testing, staging previews, and safe rollbacks.",
      },
      {
        title: "Containers & Orchestration",
        description:
          "Production Docker images, Kubernetes (AKS/EKS) or managed container apps with auto-scaling policies.",
      },
      {
        title: "Observability, Backups & FinOps",
        description:
          "Centralized logging, uptime alerts, automated encrypted backups, disaster recovery drills, and spend audits.",
      },
    ],
    capabilities: [
      "Zero-downtime blue/green and canary deployments",
      "Least-privilege IAM, private VPC networking & secret rotation",
      "Database tuning, read replicas & automated point-in-time recovery",
      "Monthly cloud cost optimization & right-sizing reports",
    ],
    techStack: ["Microsoft Azure", "AWS", "Docker", "Kubernetes", "GitHub Actions", "Azure DevOps", "Terraform"],
    workflow: [
      {
        step: "01",
        title: "Infra Assessment",
        detail: "Audit topology, single points of failure, security posture, and monthly spend.",
      },
      {
        step: "02",
        title: "Target Blueprint",
        detail: "Define VPCs, IaC modules, CI/CD stages, and RPO/RTO backup targets.",
      },
      {
        step: "03",
        title: "Parallel Provisioning",
        detail: "Stand up hardened staging and production environments alongside legacy.",
      },
      {
        step: "04",
        title: "Cutover & Runbooks",
        detail: "DNS/traffic cutover with live telemetry and operational playbooks.",
      },
    ],
    relatedCaseStudySlug: "school-erp",
    faqIds: ["faq-4", "faq-19", "faq-20", "faq-21", "faq-22"],
  },
  {
    slug: "ai-automation",
    code: "SRV-06",
    title: "AI & Automation",
    shortTitle: "AI & Automation",
    pillar: "Cloud & AI",
    icon: "cpu",
    tagline: "Practical LLM integrations, private RAG knowledge systems, workflow automation, and BI.",
    summary:
      "We deploy applied AI and deterministic automation where it actually removes manual overhead — connecting internal documents, support queues, CRM data, and executive reporting safely.",
    idealFor: "Operations-heavy teams, support desks, sales orgs, and knowledge-rich companies.",
    timelineEstimate: "3 – 10 weeks",
    engagementFit: "Discovery Sprint + Fixed-Price Delivery",
    highlights: ["AI chatbots", "RAG & LLM integration", "Workflow automation", "BI & analytics"],
    deliverables: [
      {
        title: "Private RAG Knowledge Assistants",
        description:
          "Query internal SOPs, PDFs, and product catalogs with citation-backed answers and strict access boundaries.",
      },
      {
        title: "Customer & Internal Support Copilots",
        description:
          "Intelligent triage, ticket drafting, WhatsApp/web assistants, and clean handoff to human agents.",
      },
      {
        title: "Cross-System Workflow Automation",
        description:
          "Connect email, CRM, ERP, billing, and webhooks to eliminate repetitive manual data entry.",
      },
      {
        title: "Business Intelligence & Forecasting",
        description:
          "Automated ETL pipelines and unified executive dashboards across sales, ops, and finance data.",
      },
    ],
    capabilities: [
      "Strict data isolation — your proprietary business data is never used to train public models",
      "Evaluation harnesses to verify accuracy and prevent hallucinations before rollout",
      "Deterministic fallbacks and human-in-the-loop approval gates",
      "Cost monitoring and token rate-limiting built into every deployment",
    ],
    techStack: ["Python", "Node.js", "OpenAI / Azure OpenAI", "pgvector", "PostgreSQL", "REST Webhooks"],
    workflow: [
      {
        step: "01",
        title: "Use-Case Qualification",
        detail: "Identify high-ROI manual bottlenecks and verify data readiness.",
      },
      {
        step: "02",
        title: "Pilot & Evaluation",
        detail: "Build grounded prototype tested against real historical inputs.",
      },
      {
        step: "03",
        title: "Guardrails & Integration",
        detail: "Embed inside existing ERP/CRM/web tools with permissions and logging.",
      },
      {
        step: "04",
        title: "Monitoring & Tuning",
        detail: "Track resolution rate, latency, and ongoing prompt/retrieval quality.",
      },
    ],
    relatedCaseStudySlug: "sales-crm-platform",
    faqIds: ["faq-23", "faq-24", "faq-25", "faq-26"],
  },
  {
    slug: "digital-marketing",
    code: "SRV-07",
    title: "Digital Marketing & SEO",
    shortTitle: "Digital Marketing & SEO",
    pillar: "Design & Growth",
    icon: "megaphone",
    tagline: "Compounding search visibility, paid acquisition funnels, and measurable pipeline growth.",
    summary:
      "We align technical SEO, Generative Engine Optimization (GEO), paid search/social campaigns, and landing page conversion under clear revenue metrics — never vanity impressions.",
    idealFor: "B2B firms, SaaS startups, D2C storefronts, and regional multi-location service brands.",
    timelineEstimate: "Ongoing monthly retainers (90-day milestones)",
    engagementFit: "Monthly Growth Retainer",
    highlights: ["SEO & GEO", "Google & Meta Ads", "LinkedIn & Content", "Lead generation"],
    deliverables: [
      {
        title: "Technical SEO & GEO Foundation",
        description:
          "Site architecture, schema markup, Core Web Vitals, keyword clustering, and AI-search discoverability.",
      },
      {
        title: "Google & Meta Paid Acquisition",
        description:
          "High-intent search campaigns, retargeting sequences, creative testing, and strict ROAS / CPL tracking.",
      },
      {
        title: "LinkedIn & B2B Content Funnels",
        description:
          "Authority positioning, founder/company outreach assets, and gated lead capture systems.",
      },
      {
        title: "Google Business Profile & Local SEO",
        description:
          "Local citation consistency, review velocity systems, and regional search dominance.",
      },
    ],
    capabilities: [
      "Server-side & GA4/GTM conversion tracking wired directly to CRM leads",
      "Dedicated high-converting landing pages paired with ad groups",
      "Bi-weekly experiment logs covering creatives, bids, and funnel drop-offs",
      "Transparent executive dashboards showing CPL, SQLs, and ROAS",
    ],
    techStack: ["GA4", "Google Tag Manager", "Google Ads", "Meta Ads", "Search Console", "Schema.org"],
    workflow: [
      {
        step: "01",
        title: "Funnel & Attribution Audit",
        detail: "Fix tracking gaps, define target CPL/ROAS, and benchmark competitors.",
      },
      {
        step: "02",
        title: "Technical & Landing Setup",
        detail: "Optimize indexation, conversion pages, and ad account structure.",
      },
      {
        step: "03",
        title: "Campaign Execution",
        detail: "Launch targeted search, social, and content cadences with weekly tests.",
      },
      {
        step: "04",
        title: "Scale Winners",
        detail: "Reallocate budget toward highest-converting channels and queries.",
      },
    ],
    relatedCaseStudySlug: "digital-marketing-campaign",
    faqIds: ["faq-5", "faq-6", "faq-27", "faq-28", "faq-29", "faq-30"],
  },
  {
    slug: "ui-ux-design",
    code: "SRV-08",
    title: "UI / UX & Product Design",
    shortTitle: "UI / UX Design",
    pillar: "Design & Growth",
    icon: "penTool",
    tagline: "Clarity-first product interfaces, scalable design systems, and conversion optimization.",
    summary:
      "We design calm, structured digital products that reduce cognitive load for enterprise operators and make customer conversion paths effortless.",
    idealFor: "Teams redesigning dated software, preparing investor/MVP builds, or boosting conversion.",
    timelineEstimate: "2 – 6 weeks",
    engagementFit: "Fixed-Price Design Sprint or Embedded Product Designer",
    highlights: ["Design systems", "Interactive prototypes", "Usability audits", "Conversion design"],
    deliverables: [
      {
        title: "UX Discovery & Flow Mapping",
        description:
          "User journeys, information architecture, and low-friction workflows for complex multi-role products.",
      },
      {
        title: "Component Design Systems",
        description:
          "Tokenized typography, light/dark themes, spacing rules, and developer-ready UI component specs.",
      },
      {
        title: "High-Fidelity Prototypes",
        description:
          "Clickable prototypes validated with stakeholders and target users before engineering begins.",
      },
      {
        title: "UX & CRO Audits",
        description:
          "Heuristic review of existing web apps and checkout/onboarding flows with prioritized fixes.",
      },
    ],
    capabilities: [
      "Accessibility-first contrast and keyboard usability standards",
      "Direct handoff to React/Next.js/Flutter engineers with zero translation loss",
      "Data-table, dashboard, and enterprise workflow specialization",
      "Cohesive brand alignment without visual clutter",
    ],
    techStack: ["Figma", "Design Tokens", "React UI Kits", "WCAG 2.1 AA", "Prototyping"],
    workflow: [
      {
        step: "01",
        title: "Heuristic & User Audit",
        detail: "Identify friction points, redundant steps, and user goals.",
      },
      {
        step: "02",
        title: "Wireframes & IA",
        detail: "Align screen hierarchy, navigation, and edge-case states.",
      },
      {
        step: "03",
        title: "Visual System",
        detail: "Apply typography, minimal color tokens, and reusable components.",
      },
      {
        step: "04",
        title: "Dev Handoff & QA",
        detail: "Collaborate through build implementation to verify pixel fidelity.",
      },
    ],
    relatedCaseStudySlug: "d2c-ecommerce-website",
    faqIds: ["faq-2", "faq-12", "faq-14", "faq-16"],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
