import { CASE_STUDIES, getCaseStudyBySlug } from "@/data/portfolio";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import type { NavLinkItem } from "@/types";
import { getAppBasePath } from "@/utils/assetUrl";

type PageKind =
  | "home" | "services" | "work" | "about" | "testimonials"
  | "faq" | "contact" | "privacy" | "terms" | "site-map";

interface PageInfo {
  path: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  breadcrumbs: NavLinkItem[];
  lastmod?: string;
}

export type IndexableRoute = PageInfo & {
  canonical: string;
  indexable: true;
} & (
  | { kind: PageKind }
  | { kind: "service" | "case-study"; slug: string }
);

export type SeoRoute = IndexableRoute | (PageInfo & {
  kind: "not-found";
  indexable: false;
  canonical: null;
});

// Production social previews must not inherit the optional GitHub project prefix.
export function productionImage(asset: string): string {
  const base = getAppBasePath();
  return new URL(asset.startsWith(base) ? asset.slice(base.length) : asset, SITE_CONFIG.domain).href;
}

export const logo = {
  image: productionImage(SITE_CONFIG.logoPath),
  imageAlt: `${SITE_CONFIG.brandName} logo`,
};
const hero = {
  image: productionImage("/assets/images/aura-hero.jpg"),
  imageAlt: "Laptop with code and a cloud dashboard beside a mobile app",
};
const studio = {
  image: productionImage("/assets/images/aura-studio.jpg"),
  imageAlt: "CloudBoolean Technology architectural workspace",
};
const home = { label: "Home", to: "/" };
const services = { label: "Services", to: "/services/" };
const work = { label: "Work", to: "/work/" };

function page(
  kind: PageKind,
  label: string,
  title: string,
  description: string,
  preview = logo,
  lastmod?: string,
): IndexableRoute {
  const path = kind === "home" ? "/" : `/${kind}/`;
  return {
    kind, path, title, description, lastmod, ...preview,
    canonical: SITE_CONFIG.domain + path,
    indexable: true,
    breadcrumbs: kind === "home" ? [] : [home, { label, to: path }],
  };
}

// Optional editorial overrides by existing content ID. Routing is always derived
// from the catalogues, even when a new item has no custom search copy yet.
const serviceCopy: Record<string, { title: string; description: string }> = {
  "SRV-01": {
    title: "Custom Software Development Company",
    description: "Replace spreadsheets with custom ERP, CRM and HR software. CloudBoolean builds billing, approval and reporting tools around the way your branches work.",
  },
  "SRV-02": {
    title: "SaaS Application Development Services",
    description: "Plan and build a SaaS product with CloudBoolean, from the first MVP to account onboarding, subscription billing, secure tenant data and single sign-on.",
  },
  "SRV-03": {
    title: "Website & Web Application Development",
    description: "Build a responsive website, client portal, online store or business dashboard with CloudBoolean. Explore our design, development and launch process.",
  },
  "SRV-04": {
    title: "Mobile App Development for iOS & Android",
    description: "Develop iOS and Android apps with CloudBoolean using Flutter or React Native. Support offline work, push notifications and data sync with your ERP.",
  },
  "SRV-05": {
    title: "Cloud Consulting & DevOps Services",
    description: "Move applications to Azure or AWS with CloudBoolean. Get help with cloud migrations, automated deployments, monitoring, backups and cost control.",
  },
  "SRV-06": {
    title: "AI Integration & Business Automation",
    description: "Connect your documents, support queues and CRM with CloudBoolean. Explore AI assistants, invoice extraction and automated follow-ups for your team.",
  },
  "SRV-07": {
    title: "Digital Marketing & SEO Services",
    description: "Work with CloudBoolean on technical SEO, AI search visibility, paid campaigns and landing pages. Measure which channels bring qualified leads to your business.",
  },
  "SRV-08": {
    title: "UI/UX Design & Product Design Services",
    description: "Plan simpler journeys through your app or website with CloudBoolean. Explore user flows, interactive prototypes and design systems for digital products.",
  },
};

const caseDescriptions: Record<string, string> = {
  "CS-01": "See how a retailer connected warehouse stock, GST billing, purchases and reports in one cloud ERP, giving branch teams and owners a shared inventory ledger.",
  "CS-02": "See how a specialty clinic brought doctor schedules, patient histories, check-ins, billing and department reports together in one healthcare management system.",
  "CS-03": "Learn how a school with multiple campuses used one ERP to manage student records, attendance, fee receipts, report cards and parent notifications.",
  "CS-04": "See how a B2B sales team moved from scattered spreadsheets to a shared CRM with automated lead routing, follow-up reminders and sales forecasts.",
  "CS-05": "Explore a D2C storefront rebuild that simplified mobile checkout, connected Razorpay payments, synced inventory and tracked the path from ads to orders.",
  "CS-06": "See how a B2B campaign combined technical SEO, targeted landing pages, Google Ads and conversion tracking to measure the cost of qualified leads.",
};

// Last updated date displayed on both policy pages. No build-time timestamps.
const policyDate = "2026-12-23";

export const routes: IndexableRoute[] = [
  page("home", home.label, "Custom Software, Cloud & Digital Marketing | CloudBoolean",
    "CloudBoolean builds custom software, connects business systems and manages cloud infrastructure and digital marketing for startups and growing companies.", hero),
  page("services", services.label, "Software Development & IT Services | CloudBoolean",
    "Explore CloudBoolean services for custom software, SaaS, web and mobile apps, cloud, AI, product design and digital marketing. See what each includes.", hero),
  ...SERVICES.map((service): IndexableRoute => {
    const path = `${services.to}${service.slug}/`;
    const copy = serviceCopy[service.code];
    // Use the featured project's photograph only when the project itself
    // identifies this service. Some cards link to more loosely related work.
    const study = getCaseStudyBySlug(service.relatedCaseStudySlug);
    const preview = study?.serviceSlug === service.slug
      ? { image: productionImage(study.image), imageAlt: study.imageAlt }
      : logo;
    return {
      kind: "service",
      slug: service.slug,
      path,
      title: `${copy?.title ?? service.title} | ${SITE_CONFIG.brandShort}`,
      description: copy?.description ?? service.summary,
      canonical: SITE_CONFIG.domain + path,
      indexable: true,
      breadcrumbs: [home, services, { label: service.shortTitle, to: path }],
      ...preview,
    };
  }),
  page("work", work.label, "Software Development Case Studies | CloudBoolean",
    "Explore CloudBoolean case studies in retail, healthcare, education, CRM, e-commerce and marketing. See the challenge, technical decisions and results for each."),
  ...CASE_STUDIES.map((study): IndexableRoute => {
    const path = `${work.to}${study.slug}/`;
    return {
      kind: "case-study",
      slug: study.slug,
      path,
      title: `${study.title} Case Study | ${SITE_CONFIG.brandName}`,
      description: caseDescriptions[study.code] ?? study.summary,
      canonical: SITE_CONFIG.domain + path,
      indexable: true,
      breadcrumbs: [home, work, { label: study.title, to: path }],
      image: productionImage(study.image),
      imageAlt: study.imageAlt,
    };
  }),
  page("about", "About", "About CloudBoolean Technology | Our Team & Process",
    "Meet the software and cloud team based in Paschim Medinipur, West Bengal. Learn how CloudBoolean plans, builds and supports projects from discovery to launch.", studio),
  page("testimonials", "Testimonials", "Client Testimonials & Projects | CloudBoolean Technology",
    "Meet the organizations working with CloudBoolean on software, websites and digital marketing across healthcare, retail, clean energy and other industries."),
  page("faq", "FAQ", "CloudBoolean FAQs | Project Pricing, Delivery & Support",
    "Find answers about CloudBoolean project pricing, development timelines, contracts, source code ownership, cloud security, AI, marketing and ongoing support."),
  page("contact", "Contact", "Contact CloudBoolean Technology | Request a Consultation",
    "Discuss a software, cloud or digital marketing project with CloudBoolean. Request a discovery call or find our phone, email and West Bengal office address.", studio),
  page("privacy", "Privacy Policy", "Privacy Policy | How CloudBoolean Uses Your Data",
    "Learn how CloudBoolean uses project enquiries, newsletter subscriptions and website analytics, and how to request data deletion or contact us about privacy.", logo, policyDate),
  page("terms", "Terms of Service", "Terms of Service & Software Ownership | CloudBoolean",
    "Read CloudBoolean’s terms for software development and consulting, including project agreements, confidentiality, milestone payments and source code ownership.", logo, policyDate),
  page("site-map", "Sitemap", "Website Directory & HTML Sitemap | CloudBoolean",
    "Find CloudBoolean services, software case studies, company information, project FAQs, contact details and legal policies in one website directory."),
];

export const redirects: Record<string, string> = {
  "/portfolio/": work.to,
  "/sitemap/": "/site-map/",
};

export const notFound = {
  kind: "not-found",
  path: "/404.html",
  title: "Page Not Found | CloudBoolean Technology",
  description: "The requested page could not be found. Visit the CloudBoolean homepage, browse our services or contact our team.",
  indexable: false,
  canonical: null,
  breadcrumbs: [],
  ...logo,
} satisfies SeoRoute;

const byPath = new Map(routes.map((route) => [route.path, route]));

export function getRoute(pathname: string): SeoRoute {
  const path = pathname.split(/[?#]/, 1)[0];
  return byPath.get(path.endsWith("/") ? path : `${path}/`) ?? notFound;
}
