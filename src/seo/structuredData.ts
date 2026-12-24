import { FAQS } from "@/data/faqs";
import { getCaseStudyBySlug } from "@/data/portfolio";
import { getServiceBySlug } from "@/data/services";
import { SITE_CONFIG as site } from "@/data/site";
import { logo, type IndexableRoute } from "./routes";

const root = `${site.domain}/`;
const publisher = { "@id": `${root}#organization` };
const website = { "@id": `${root}#website` };
const telephone = site.phoneHref.slice("tel:".length);

// The site lists an office and supports remote clients. It does not confirm
// walk-in access or public opening hours, so keep a single Organization.
const organization = {
  "@type": "Organization",
  ...publisher,
  name: site.brandName,
  alternateName: site.brandShort,
  url: root,
  logo: logo.image,
  description: site.tagline,
  email: site.email,
  telephone,
  address: { "@type": "PostalAddress", ...site.address.postal },
  sameAs: site.socials.map(({ href }) => href),
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Project enquiries",
    email: site.email,
    telephone,
  },
};

const pageTypes: Record<IndexableRoute["kind"], string> = {
  home: "WebPage",
  services: "CollectionPage",
  service: "WebPage",
  work: "CollectionPage",
  "case-study": "WebPage",
  about: "AboutPage",
  testimonials: "CollectionPage",
  faq: "FAQPage",
  contact: "ContactPage",
  privacy: "WebPage",
  terms: "WebPage",
  "site-map": "CollectionPage",
};

function detailEntity(route: IndexableRoute) {
  const url = route.canonical;
  if (route.kind === "service") {
    const service = getServiceBySlug(route.slug);
    if (!service) throw new Error(`Missing service for ${url}`);
    return {
      "@type": "Service",
      "@id": `${url}#service`,
      url,
      name: service.title,
      serviceType: service.title,
      category: service.pillar,
      description: service.summary,
      provider: publisher,
      areaServed: "India", // FAQ on location and service coverage.
    };
  }
  if (route.kind === "case-study") {
    const study = getCaseStudyBySlug(route.slug);
    if (!study) throw new Error(`Missing case study for ${url}`);
    return {
      "@type": "CreativeWork",
      "@id": `${url}#case-study`,
      url,
      name: study.title,
      description: study.summary,
      genre: "Case study",
      image: route.image,
      inLanguage: "en",
      publisher,
    };
  }
}

export function structuredData(route: IndexableRoute) {
  const url = route.canonical;
  const detail = detailEntity(route);
  const breadcrumb = route.breadcrumbs.length ? {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: route.breadcrumbs.map(({ label, to }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: label,
      item: site.domain + to,
    })),
  } : undefined;

  // The home and service pages repeat selected answers. Mark them up once,
  // on the complete FAQ page where every answer is available.
  const mainEntity = route.kind === "faq"
    ? FAQS.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      }))
    : detail && { "@id": detail["@id"] };

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        ...website,
        name: site.brandName,
        alternateName: site.brandShort,
        url: root,
        inLanguage: "en",
        publisher,
      },
      {
        "@type": pageTypes[route.kind],
        "@id": `${url}#webpage`,
        url,
        name: route.title,
        description: route.description,
        inLanguage: "en",
        isPartOf: website,
        publisher,
        dateModified: route.lastmod,
        breadcrumb: breadcrumb && { "@id": breadcrumb["@id"] },
        mainEntity,
      },
      ...(breadcrumb ? [breadcrumb] : []),
      ...(detail ? [detail] : []),
    ],
  };
}
