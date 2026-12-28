import type { CaseStudy } from "@/types";
import { assetUrl } from "@/utils/assetUrl";

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "retail-erp-platform",
    code: "CS-01",
    title: "Retail ERP Platform",
    category: "ERP",
    clientSector: "Multi-Store Retail & Spice Distribution",
    timeline: "14 weeks · Phased rollout",
    summary:
      "Inventory, billing, sales, purchase, and reporting unified into one cloud ERP for a multi-store retailer.",
    challenge:
      "Disconnected branch spreadsheets and manual stock reconciliation caused billing delays, shrinkage blind spots, and slow end-of-day reporting.",
    solution:
      "Engineered a unified cloud ERP featuring a real-time warehouse stock ledger, GST-ready POS billing, vendor purchase workflows, and central owner reporting.",
    beforePoints: [
      "Branch inventory maintained separately in local spreadsheets",
      "Manual reconciliation between purchases, transfers, and POS sales",
      "End-of-day stock and margin reports compiled manually each week",
    ],
    afterPoints: [
      "Single live stock ledger shared across warehouses and retail counters",
      "Fast barcode POS billing with automated GST invoice generation",
      "Real-time owner dashboard tracking margins, reorder alerts, and vendor dues",
    ],
    architectureNotes: [
      {
        label: "Ledger & Inventory Engine",
        detail: "Transactional SQL Server ledger tracking batch-level stock movements across branches.",
      },
      {
        label: "POS & Billing Layer",
        detail: "Responsive React POS screens optimized for keyboard-driven counter checkout.",
      },
      {
        label: "Role Governance",
        detail: "Granular branch manager, cashier, accountant, and owner permissions with audit logs.",
      },
    ],
    outcomeMetric: "-25%",
    outcomeLabel: "Reduced operational cost",
    image: assetUrl("assets/images/case-retail.jpg"),
    imageAlt: "Retail ERP dashboard on a POS terminal",
    stack: [".NET Core", "React", "SQL Server", "Azure"],
    serviceSlug: "custom-software",
    deliverables: [
      "Multi-branch stock & batch ledger",
      "Fast POS billing & GST invoicing",
      "Supplier purchase order automation",
      "Role-based owner analytics",
    ],
  },
  {
    slug: "healthcare-management-system",
    code: "CS-02",
    title: "Healthcare Management System",
    category: "Healthcare",
    clientSector: "Multi-Specialty Clinic Operations",
    timeline: "12 weeks · Clinic deployment",
    summary:
      "Appointments, doctors, patients, billing, and analytics unified into one organized clinical operations platform.",
    challenge:
      "Paper appointment registers and separate billing software created front-desk bottlenecks and fragmented patient histories across departments.",
    solution:
      "Built an integrated clinical platform streamlining doctor scheduling, digital patient records, consultation billing, and department revenue analytics.",
    beforePoints: [
      "Manual appointment books leading to double-booked slots and waiting room delays",
      "Patient visit notes separated from reception billing software",
      "No consolidated view of doctor utilization or department-level revenue",
    ],
    afterPoints: [
      "Unified doctor slot scheduling and front-desk queue check-ins",
      "Structured patient history accessible directly during consultation",
      "Automated consultation receipts and daily clinic financial summaries",
    ],
    architectureNotes: [
      {
        label: "Patient & Scheduling Core",
        detail: "ASP.NET Core APIs backed by PostgreSQL with strict patient-record access boundaries.",
      },
      {
        label: "Clinic Front-Desk UI",
        detail: "Low-click React interface designed for rapid reception check-in and billing.",
      },
      {
        label: "Audit & Reliability",
        detail: "Automated daily cloud backups on Azure with activity logging on sensitive updates.",
      },
    ],
    outcomeMetric: "+40%",
    outcomeLabel: "Improved operational efficiency",
    image: assetUrl("assets/images/case-healthcare.jpg"),
    imageAlt: "Doctor reviewing a healthcare management dashboard",
    stack: ["ASP.NET Core", "React", "PostgreSQL", "Azure"],
    serviceSlug: "custom-software",
    deliverables: [
      "Doctor slot & queue scheduling",
      "Structured patient case histories",
      "Automated reception billing & receipts",
      "Clinic revenue & utilization reports",
    ],
  },
  {
    slug: "school-erp",
    code: "CS-03",
    title: "School ERP",
    category: "Education",
    clientSector: "Multi-Branch Educational Institution",
    timeline: "10 weeks · Multi-campus launch",
    summary:
      "Attendance, fee collection, exam results, and student records centralized across multiple school branches.",
    challenge:
      "Manual fee tracking, scattered branch Excel sheets, and slow result tabulation consumed administrative hours every academic term.",
    solution:
      "Delivered a multi-branch school management system automating digital fee receipts, daily attendance logs, report-card generation, and parent notifications.",
    beforePoints: [
      "Separate attendance and fee ledgers maintained across campus offices",
      "Manual marks entry and formatting delaying term result publishing",
      "No centralized parent communication log or branch-wide fee visibility",
    ],
    afterPoints: [
      "Centralized student registry covering admissions, attendance, and academic records",
      "Instant fee ledger updates with printable and digital fee receipts",
      "Automated grade calculation and term report-card generation across branches",
    ],
    architectureNotes: [
      {
        label: "Multi-Branch Tenancy",
        detail: "Branch-scoped staff permissions allowing central principal oversight across campuses.",
      },
      {
        label: "Document & Report Engine",
        detail: "Automated PDF receipt and academic transcript rendering with zero manual formatting.",
      },
      {
        label: "Cloud Hosting",
        detail: "Hosted on AWS with auto-scaling during peak exam result and fee-window traffic.",
      },
    ],
    outcomeMetric: "100%",
    outcomeLabel: "Digitized school operations",
    image: assetUrl("assets/images/case-school.jpg"),
    imageAlt: "Students using laptops with a school ERP on screen",
    stack: ["Node.js", "React", "PostgreSQL", "AWS"],
    serviceSlug: "custom-software",
    deliverables: [
      "Multi-branch student registry",
      "Fee ledger & instant receipt generation",
      "Exam marks & automated grade cards",
      "Attendance & notice workflows",
    ],
  },
  {
    slug: "sales-crm-platform",
    code: "CS-04",
    title: "Sales CRM Platform",
    category: "CRM",
    clientSector: "B2B Outbound Sales Organization",
    timeline: "9 weeks · Sales rollout",
    summary:
      "Lead tracking, visual deal pipeline, customer 360 timelines, and conversion analytics for an outbound sales team.",
    challenge:
      "Inbound and outbound leads lived in personal sheets and email threads, causing missed follow-ups and zero visibility into rep conversion rates.",
    solution:
      "Designed and shipped a custom CRM with automated lead assignment, structured stage SLAs, activity timelines, and manager forecasting views.",
    beforePoints: [
      "Leads distributed manually over chats with frequent follow-up drop-offs",
      "No shared call, email, or proposal history when accounts changed reps",
      "Weekly sales forecasting assembled manually before leadership meetings",
    ],
    afterPoints: [
      "Round-robin lead routing with automated next-follow-up reminders",
      "Unified customer 360 timeline linking notes, quotes, and deal stages",
      "Live pipeline conversion, rep velocity, and revenue forecast dashboards",
    ],
    architectureNotes: [
      {
        label: "Pipeline & Queue Engine",
        detail: "Node.js + Redis background jobs handling follow-up SLA triggers and lead webhooks.",
      },
      {
        label: "Interactive Workspace",
        detail: "Fast Next.js deal board and keyboard-navigable lead tables with instant filtering.",
      },
      {
        label: "Reporting Layer",
        detail: "Indexed PostgreSQL views delivering sub-second funnel conversion breakdowns.",
      },
    ],
    outcomeMetric: "+38%",
    outcomeLabel: "Higher lead conversion rate",
    image: assetUrl("assets/images/case-crm.jpg"),
    imageAlt: "Sales team viewing CRM analytics on a large display",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Redis"],
    serviceSlug: "saas-development",
    deliverables: [
      "Automated lead capture & routing",
      "Pipeline stage & follow-up reminders",
      "Customer 360 activity log",
      "Rep performance & forecast dashboards",
    ],
  },
  {
    slug: "d2c-ecommerce-website",
    code: "CS-05",
    title: "D2C E-Commerce Website",
    category: "E-Commerce",
    clientSector: "Direct-to-Consumer Retail Brand",
    timeline: "6 weeks · Storefront relaunch",
    summary:
      "High-converting storefront with payment gateway, real-time inventory sync, order management, and growth marketing.",
    challenge:
      "A slow template storefront with high mobile checkout drop-off and disconnected inventory limited online revenue scaling.",
    solution:
      "Rebuilt a fast mobile-first D2C storefront wired with streamlined payment checkout, automated inventory sync, and conversion-tracked ad funnels.",
    beforePoints: [
      "Heavy theme scripts creating sluggish mobile product page loads",
      "Multi-step checkout causing cart abandonment on mobile devices",
      "Manual SKU stock adjustments between warehouse and online catalog",
    ],
    afterPoints: [
      "Sub-second mobile storefront built in Next.js with streamlined checkout",
      "Direct Razorpay payment webhooks and live SKU inventory synchronization",
      "Full GA4 e-commerce funnel tracking tied to paid acquisition campaigns",
    ],
    architectureNotes: [
      {
        label: "Storefront Performance",
        detail: "Next.js static & edge product caching engineered for fast mobile browsing.",
      },
      {
        label: "Payment & Order Flow",
        detail: "Idempotent Razorpay webhook handlers preventing duplicate or missed order records.",
      },
      {
        label: "Conversion Attribution",
        detail: "Event-level checkout telemetry feeding directly into campaign optimization.",
      },
    ],
    outcomeMetric: "2.7x",
    outcomeLabel: "Online revenue in 6 months",
    image: assetUrl("assets/images/case-ecom.jpg"),
    imageAlt: "Smartphone displaying an e-commerce checkout",
    stack: ["Next.js", "TypeScript", "Razorpay", "GA4"],
    serviceSlug: "web-development",
    deliverables: [
      "Fast mobile-first checkout UX",
      "Payment gateway & courier webhooks",
      "Live SKU inventory synchronization",
      "Conversion tracking & retargeting setup",
    ],
  },
  {
    slug: "digital-marketing-campaign",
    code: "CS-06",
    title: "Digital Marketing Campaign",
    category: "Marketing",
    clientSector: "B2B SaaS & Industrial Compliance",
    timeline: "6 months · Ongoing growth",
    summary:
      "Integrated technical SEO, Google Ads, LinkedIn positioning, and conversion landing pages for measurable pipeline growth.",
    challenge:
      "Rising cost-per-lead on unoptimized ad sets and weak organic search visibility resulted in unpredictable sales pipeline.",
    solution:
      "Restructured search intent architecture, built dedicated landing funnels with GTM/GA4 attribution, and ran disciplined paid + organic experiments.",
    beforePoints: [
      "Paid search ads sending high-intent clicks to generic unoptimized pages",
      "Incomplete conversion tracking hiding true cost per qualified lead",
      "Thin technical SEO metadata limiting organic discovery for core services",
    ],
    afterPoints: [
      "Intent-matched landing pages engineered for fast load and clear lead capture",
      "End-to-end GTM and GA4 conversion attribution mapped to qualified inquiries",
      "Compounding organic traffic paired with tightly segmented search and LinkedIn ads",
    ],
    architectureNotes: [
      {
        label: "Tracking & Attribution",
        detail: "Clean Google Tag Manager and GA4 event taxonomy separating raw clicks from SQLs.",
      },
      {
        label: "Technical SEO & Schema",
        detail: "Structured JSON-LD organization/service schema and clean semantic page hierarchy.",
      },
      {
        label: "Weekly Experiment Loop",
        detail: "Iterative ad-group pruning, negative keyword hygiene, and landing-page testing.",
      },
    ],
    outcomeMetric: "+300%",
    outcomeLabel: "Increase in qualified leads",
    image: assetUrl("assets/images/case-marketing.jpg"),
    imageAlt: "Laptop showing rising digital marketing analytics",
    stack: ["Technical SEO", "Google Ads", "Meta Ads", "GTM / GA4"],
    serviceSlug: "digital-marketing",
    deliverables: [
      "High-intent search & landing architecture",
      "Server & GTM lead attribution tracking",
      "Google & Meta paid funnel restructuring",
      "LinkedIn & brand authority strategy",
    ],
  },
];

export const CASE_CATEGORIES = [
  "All",
  "ERP",
  "Healthcare",
  "Education",
  "CRM",
  "E-Commerce",
  "Marketing",
] as const;

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

export interface HeroProductSnapshot {
  slug: string;
  tabLabel: string;
  icon: "retail" | "healthcare" | "education" | "crm";
  title: string;
  tagline: string;
  statusTitle: string;
  statusDetail: string;
  metricBadge: string;
  image: string;
  imageAlt: string;
}

/**
 * Shipped CloudBoolean product snapshots featured above the fold on the homepage.
 * Swap `image` paths with real product UI screenshots placed under
 * `public/assets/images/products/` whenever new captures are ready.
 */
export const HERO_PRODUCT_SNAPSHOTS: HeroProductSnapshot[] = [
  {
    slug: "retail-erp-platform",
    tabLabel: "Retail",
    icon: "retail",
    title: "Retail ERP",
    tagline: "One stock ledger for every store.",
    statusTitle: "Stock updated",
    statusDetail: "Across all stores",
    metricBadge: "-25% operational cost",
    image: assetUrl("assets/images/case-retail.jpg"),
    imageAlt: "CloudBoolean Retail ERP point-of-sale and live multi-store stock ledger",
  },
  {
    slug: "healthcare-management-system",
    tabLabel: "Healthcare",
    icon: "healthcare",
    title: "Healthcare Suite",
    tagline: "Appointments, patient EHR & billing unified.",
    statusTitle: "Clinic queue synced",
    statusDetail: "Live across departments",
    metricBadge: "+40% clinic efficiency",
    image: assetUrl("assets/images/case-healthcare.jpg"),
    imageAlt: "CloudBoolean Healthcare Management System clinical workflow dashboard",
  },
  {
    slug: "school-erp",
    tabLabel: "Education",
    icon: "education",
    title: "School ERP",
    tagline: "Attendance, fees & report cards across campuses.",
    statusTitle: "Term fees reconciled",
    statusDetail: "100% digital receipts",
    metricBadge: "100% digitized ops",
    image: assetUrl("assets/images/case-school.jpg"),
    imageAlt: "CloudBoolean School ERP student records and multi-branch administration",
  },
  {
    slug: "sales-crm-platform",
    tabLabel: "Sales CRM",
    icon: "crm",
    title: "Sales CRM",
    tagline: "Automated lead routing & customer 360 views.",
    statusTitle: "Pipeline synced",
    statusDetail: "Real-time deal velocity",
    metricBadge: "+38% conversion rate",
    image: assetUrl("assets/images/case-crm.jpg"),
    imageAlt: "CloudBoolean Sales CRM pipeline analytics and conversion dashboard",
  },
];
