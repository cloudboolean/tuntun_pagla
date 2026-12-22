import type { FaqCategory, FaqItem } from "@/types";

export const FAQ_CATEGORIES: FaqCategory[] = [
  "General & Discovery",
  "Pricing, Contracts & IP",
  "Engineering & Delivery",
  "Cloud & Security",
  "AI & Automation",
  "Marketing & SEO",
  "Support & SLAs",
];

export const FAQS: FaqItem[] = [
  // General & Discovery
  {
    id: "faq-10",
    category: "General & Discovery",
    question: "How does the consultation and onboarding process work?",
    answer:
      "Book a 30-minute discovery call via our Contact page. We review your business goals, technical constraints, and timeline, then deliver a written architecture and scope proposal within 48 hours. Approved engagements typically kick off within 5–7 business days.",
  },
  {
    id: "faq-32",
    category: "General & Discovery",
    question: "Do you work with startups, SMEs, or established enterprises?",
    answer:
      "We partner across all three stages: early founders validating an MVP, growing SMEs replacing disconnected spreadsheets with ERP/CRM software, and multi-branch enterprises modernizing legacy systems and cloud pipelines.",
  },
  {
    id: "faq-33",
    category: "General & Discovery",
    question: "Where is CloudBoolean Technology located and which time zones do you support?",
    answer:
      "Our engineering base is in Paschim Medinipur, West Bengal, India, serving clients across India and internationally. We align sprint demos, daily stand-ups, and Slack/Teams overlap windows with IST, UK/EU, Middle East, and US time zones.",
  },
  {
    id: "faq-34",
    category: "General & Discovery",
    question: "How involved do we need to be during development?",
    answer:
      "We keep stakeholder overhead light and predictable: one weekly 30-minute sprint demo plus asynchronous updates in a shared project board. During discovery and UAT sign-off we collaborate closely with your domain leads.",
  },
  {
    id: "faq-35",
    category: "General & Discovery",
    question: "Can CloudBoolean collaborate with our existing in-house engineering or marketing team?",
    answer:
      "Yes. Under our Dedicated Team or specialized sprint model, our engineers, DevOps specialists, or SEO leads integrate directly into your Git repositories, Jira/Linear boards, and release workflows.",
  },

  // Pricing, Contracts & IP
  {
    id: "faq-1",
    category: "Pricing, Contracts & IP",
    question: "How much does a custom software project cost?",
    answer:
      "Project pricing depends on feature scope, third-party integrations, compliance requirements, and timeline. Following our discovery call, we provide an itemized estimate with fixed milestones or monthly dedicated pod pricing so there are no surprise invoices.",
    relatedServiceSlug: "custom-software",
  },
  {
    id: "faq-9",
    category: "Pricing, Contracts & IP",
    question: "Do you sign NDAs and assign 100% of intellectual property to clients?",
    answer:
      "Always. We sign mutual NDAs prior to technical discovery if requested, and all custom source code, cloud configurations, design files, and data assets are assigned 100% to your company upon milestone payment.",
    relatedServiceSlug: "custom-software",
  },
  {
    id: "faq-11",
    category: "Pricing, Contracts & IP",
    question: "Which engagement model should we choose: Fixed-Price, Dedicated Team, or Time & Material?",
    answer:
      "Choose Fixed-Price when requirements are clearly defined and deliverables are locked upfront. Choose a Dedicated Team when building an evolving SaaS or multi-phase product that needs continuous velocity. Choose Time & Material for audits, R&D spikes, or flexible consulting.",
    relatedServiceSlug: "saas-development",
  },
  {
    id: "faq-12",
    category: "Pricing, Contracts & IP",
    question: "How are payments structured across an engagement?",
    answer:
      "Fixed-scope projects are split into transparent milestone tranches (typically discovery/design sign-off, core build staging demo, UAT completion, and production launch). Dedicated retainers and marketing retainers are billed monthly.",
    relatedServiceSlug: "ui-ux-design",
  },
  {
    id: "faq-36",
    category: "Pricing, Contracts & IP",
    question: "Who pays for cloud hosting, domains, and third-party API licenses?",
    answer:
      "All Azure, AWS, domain, payment gateway, and SaaS API accounts are provisioned directly under your company's billing account so you maintain uninterrupted ownership and full vendor transparency.",
  },

  // Engineering & Delivery
  {
    id: "faq-2",
    category: "Engineering & Delivery",
    question: "What is a typical project timeline from kickoff to launch?",
    answer:
      "Corporate websites and focused landing experiences take 2–4 weeks. Multi-tenant SaaS MVPs or mobile apps typically ship in 8–14 weeks. Full-scale custom ERPs and multi-module enterprise platforms run 4–9 months with phased departmental rollouts.",
    relatedServiceSlug: "web-development",
  },
  {
    id: "faq-7",
    category: "Engineering & Delivery",
    question: "What technology stack do you build with?",
    answer:
      "For backend and APIs we use .NET / ASP.NET Core, Node.js, and Python; for web frontends React, Next.js, Angular, and TypeScript; for mobile Flutter and React Native; for data SQL Server, PostgreSQL, MongoDB, and Redis; and for cloud Microsoft Azure and AWS.",
  },
  {
    id: "faq-13",
    category: "Engineering & Delivery",
    question: "Can you customize an ERP or CRM around our exact GST, inventory, or clinic workflows?",
    answer:
      "Yes — that is our core strength. Instead of forcing your staff to adapt to rigid off-the-shelf templates, we model your pricing tiers, approvals, branch permissions, tax invoices, and reports directly into the software.",
    relatedServiceSlug: "custom-software",
  },
  {
    id: "faq-14",
    category: "Engineering & Delivery",
    question: "Do we get an admin dashboard to manage content, users, and reports ourselves?",
    answer:
      "Every web application, e-commerce site, and operational system we ship includes a clean, role-protected admin interface so non-technical team members can manage records, export CSV/PDF reports, and control access without developer intervention.",
    relatedServiceSlug: "web-development",
  },
  {
    id: "faq-15",
    category: "Engineering & Delivery",
    question: "Can you migrate data from Excel spreadsheets or legacy software without losing records?",
    answer:
      "Yes. We write repeatable import/validation scripts that clean duplicate records, map relational IDs, and verify row totals against your historical sheets before switching production traffic.",
    relatedServiceSlug: "custom-software",
  },
  {
    id: "faq-16",
    category: "Engineering & Delivery",
    question: "Are your websites and web apps mobile-responsive and accessible?",
    answer:
      "Every build is engineered mobile-first with responsive layouts across phones, tablets, and wide desktop displays, paired with semantic HTML, keyboard focus handling, and high-contrast light/dark legibility.",
    relatedServiceSlug: "web-development",
  },
  {
    id: "faq-17",
    category: "Engineering & Delivery",
    question: "Do you build native iOS/Android apps or cross-platform apps?",
    answer:
      "For most business and SaaS products, we recommend Flutter or React Native to ship iOS and Android simultaneously with one unified codebase and near-native performance. Where deep hardware APIs demand it, we write native bridges.",
    relatedServiceSlug: "mobile-apps",
  },
  {
    id: "faq-18",
    category: "Engineering & Delivery",
    question: "Do you handle Google Play Store and Apple App Store publishing?",
    answer:
      "Yes. We prepare build signing, store metadata, privacy declarations, and review responses to take your app cleanly through both Apple App Store and Google Play Console approvals.",
    relatedServiceSlug: "mobile-apps",
  },

  // Cloud & Security
  {
    id: "faq-4",
    category: "Cloud & Security",
    question: "Can you help us migrate existing applications or databases to Azure or AWS?",
    answer:
      "Yes. We handle end-to-end cloud migrations — from lift-and-shift stabilization to containerized re-architecture — using Infrastructure-as-Code and staged replication for zero-downtime cutovers.",
    relatedServiceSlug: "cloud-devops",
  },
  {
    id: "faq-8",
    category: "Cloud & Security",
    question: "How do you ensure application and data security?",
    answer:
      "We follow OWASP Top-10 hardening, parameterized queries, encrypted secrets management, least-privilege IAM, role-based access control, HTTPS/TLS enforcement, audit logs, and regular dependency vulnerability scans.",
  },
  {
    id: "faq-19",
    category: "Cloud & Security",
    question: "How do you prevent downtime during new software updates?",
    answer:
      "We set up automated CI/CD pipelines via GitHub Actions or Azure DevOps using staging verification, automated database migration checks, and blue/green or rolling deployments with instant rollback capability.",
    relatedServiceSlug: "cloud-devops",
  },
  {
    id: "faq-20",
    category: "Cloud & Security",
    question: "What backup and disaster recovery protections do you put in place?",
    answer:
      "Production systems are configured with automated daily encrypted snapshots, point-in-time database recovery, geo-redundant storage options, and documented restoration runbooks tested before launch.",
    relatedServiceSlug: "cloud-devops",
  },
  {
    id: "faq-21",
    category: "Cloud & Security",
    question: "Can you audit and reduce our existing AWS or Azure cloud bill?",
    answer:
      "Yes. Our FinOps reviews identify idle instances, oversized databases, unattached storage volumes, missing reserved capacity, and caching opportunities — often lowering recurring monthly spend by 20–40%.",
    relatedServiceSlug: "cloud-devops",
  },
  {
    id: "faq-22",
    category: "Cloud & Security",
    question: "How do you handle multi-tenant data isolation in SaaS products?",
    answer:
      "Depending on compliance and scale targets, we enforce tenant isolation at the database layer (row-level security or isolated schemas), sign scoped session tokens, and run automated authorization tests.",
    relatedServiceSlug: "saas-development",
  },

  // AI & Automation
  {
    id: "faq-23",
    category: "AI & Automation",
    question: "What practical AI solutions can CloudBoolean build for an SMB or enterprise?",
    answer:
      "We focus on high-ROI applications: internal knowledge assistants (RAG) over SOPs and manuals, customer support triage chatbots, automated document/invoice extraction, CRM lead enrichment, and executive BI summaries.",
    relatedServiceSlug: "ai-automation",
  },
  {
    id: "faq-24",
    category: "AI & Automation",
    question: "Will our company data be used to train public AI models?",
    answer:
      "No. We integrate enterprise API endpoints (such as Azure OpenAI and zero-retention commercial APIs) where prompts, documents, and outputs stay strictly isolated within your tenant and are never used for public model training.",
    relatedServiceSlug: "ai-automation",
  },
  {
    id: "faq-25",
    category: "AI & Automation",
    question: "How do you prevent AI chatbots from inventing wrong answers?",
    answer:
      "We implement grounded Retrieval-Augmented Generation (RAG) tied strictly to verified documents, return source citations, enforce refusal rules when confidence is low, and run automated evaluation sets prior to rollout.",
    relatedServiceSlug: "ai-automation",
  },
  {
    id: "faq-26",
    category: "AI & Automation",
    question: "Can you automate repetitive workflows between our website, WhatsApp, CRM, and ERP?",
    answer:
      "Yes. We build reliable event-driven automations and webhook pipelines so new leads, invoice events, order updates, and approval alerts sync automatically across your operational stack.",
    relatedServiceSlug: "ai-automation",
  },

  // Marketing & SEO
  {
    id: "faq-5",
    category: "Marketing & SEO",
    question: "How do you structure and run digital marketing campaigns?",
    answer:
      "We start with concrete revenue targets (target CPL, qualified MQLs, or ROAS), fix conversion tracking and landing pages first, then run disciplined weekly experiments across Google Search, Meta Ads, LinkedIn, and email.",
    relatedServiceSlug: "digital-marketing",
  },
  {
    id: "faq-6",
    category: "Marketing & SEO",
    question: "How long does SEO take to produce measurable results?",
    answer:
      "Technical fixes, indexation cleanups, and Google Business Profile optimizations often show ranking movement within 4–8 weeks. Compounding non-branded organic traffic and inbound lead velocity typically accelerate from month 3 onward.",
    relatedServiceSlug: "digital-marketing",
  },
  {
    id: "faq-27",
    category: "Marketing & SEO",
    question: "What is GEO (Generative Engine Optimization) and why does it matter?",
    answer:
      "GEO structures your site's technical schema, entity clarity, and authoritative answers so modern AI search engines and answer assistants accurately cite your brand alongside traditional Google organic listings.",
    relatedServiceSlug: "digital-marketing",
  },
  {
    id: "faq-28",
    category: "Marketing & SEO",
    question: "Do you build dedicated landing pages alongside Google or Meta ad campaigns?",
    answer:
      "Yes. Sending paid traffic to slow generic homepages wastes ad spend. Because our marketing team sits alongside our web engineers, we ship fast, message-matched landing pages with clean GTM/GA4 conversion tracking.",
    relatedServiceSlug: "digital-marketing",
  },
  {
    id: "faq-29",
    category: "Marketing & SEO",
    question: "Do we keep full ownership of our Google Ads, Meta, GA4, and Search Console accounts?",
    answer:
      "100%. Every ad account, analytics property, pixel, and creative asset lives under your business ownership, with transparent reporting on ad spend vs. agency fees.",
    relatedServiceSlug: "digital-marketing",
  },
  {
    id: "faq-30",
    category: "Marketing & SEO",
    question: "Can you optimize our Google Business Profile for regional or multi-location searches?",
    answer:
      "Yes. We configure categories, localized service descriptions, schema markup, citation consistency, and review workflows to lift local pack visibility.",
    relatedServiceSlug: "digital-marketing",
  },

  // Support & SLAs
  {
    id: "faq-3",
    category: "Support & SLAs",
    question: "Do you provide post-launch support and maintenance?",
    answer:
      "Yes. Every custom software and web project includes a 90-day post-launch defect warranty. Beyond launch, clients can opt into monthly maintenance SLAs covering security patches, dependency updates, uptime monitoring, and priority enhancements.",
  },
  {
    id: "faq-31",
    category: "Support & SLAs",
    question: "What happens if we need new features six months after launch?",
    answer:
      "Because we write clean, documented, modular code with automated builds, onboarding new features later is straightforward. You can engage us for discrete feature sprints or switch to a flexible monthly retainer at any time.",
  },
];
