import type { NavLinkItem } from "@/types";
import { assetUrl } from "@/utils/assetUrl";

const postal = {
  streetAddress: "Basantapur, Sultanpur",
  addressLocality: "Paschim Medinipur",
  addressRegion: "West Bengal",
  postalCode: "721149",
  addressCountry: "IN",
} as const;

export const SITE_CONFIG = {
  brandShort: "CloudBoolean",
  brandName: "CloudBoolean Technology",
  tagline: "Custom Software, Cloud & Digital Solutions",
  motto: "Innovate. Integrate. Elevate.",
  foundedYear: 2021,
  domain: "https://cloudboolean.com",
  logoPath: assetUrl("assets/images/logo.png"),
  email: "info@cloudboolean.com",
  phone: "+91 9674134655",
  phoneHref: "tel:+919674134655",
  address: {
    short: "9FWG+J7H, Sultanpur, West Bengal 721149",
    postal,
    full: `${postal.streetAddress}, ${postal.addressLocality}, ${postal.addressRegion} ${postal.postalCode}, India`,
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=22.396378,87.475520",
  },
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/cloudboolean/",
    },
    {
      label: "X",
      href: "https://x.com/CloudBoolean",
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61594820609603",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/cloudboolean/",
    },
  ],
  emailjs: {
    publicKey: "ykq77V6YoXO6S1kWm",
    serviceId: "service_w73ik9j",
    templateId: "template_1ftircf",
  },
  // Public write-only Google Apps Script Web App URL for logging ContactForm inquiries to Google Sheets.
  // Paste the deployed Apps Script URL here (or set VITE_INQUIRY_SHEET_URL during build).
  inquirySheetUrl:
    (import.meta.env.VITE_INQUIRY_SHEET_URL as string | undefined)?.trim() ||
    "https://script.google.com/macros/s/AKfycbxwZfNTOunzOHyKAhErYgaACqllBRafUKzXpoh4TpFV7vRe-jloU4WjOzmBuZ6Y7WII/exec",
} as const;

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services/" },
  { label: "Work", to: "/work/" },
  { label: "About", to: "/about/" },
  { label: "Testimonials", to: "/testimonials/" },
  { label: "FAQ", to: "/faq/" },
  { label: "Contact", to: "/contact/" },
];

export const FOOTER_QUICK_LINKS: NavLinkItem[] = [
  { label: "Home", to: "/" },
  { label: "All Services", to: "/services/" },
  { label: "Case Studies", to: "/work/" },
  { label: "About & Process", to: "/about/" },
  { label: "Client Testimonials", to: "/testimonials/" },
  { label: "FAQ", to: "/faq/" },
  { label: "Request a 30-minute call", to: "/contact/?call=1#inquiry-form" },
];
