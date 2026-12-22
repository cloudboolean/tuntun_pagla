import type { NavLinkItem } from "@/types";
import { assetUrl } from "@/utils/assetUrl";

export const SITE_CONFIG = {
  brandShort: "CloudBoolean",
  brandName: "CloudBoolean Technology",
  tagline: "Custom Software, Cloud & Digital Solutions",
  foundedYear: 2021,
  domain: "https://cloudboolean.com",
  logoPath: assetUrl("assets/images/logo.png"),
  email: "info@cloudboolean.com",
  phone: "+91 9674134655",
  phoneHref: "tel:+919674134655",
  address: {
    short: "9FWG+J7H, Sultanpur, West Bengal 721149",
    full: "Basantapur, Sultanpur, Paschim Medinipur, West Bengal 721149, India",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d239.8603989035313!2d87.47552046924774!3d22.39637793611581!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1d4d8cfde9f8a7%3A0x93463ea39de933d8!2s9FWG%2BJ7H%2C%20Sultanpur%2C%20West%20Bengal%20721149!5e1!3m2!1sen!2sin!4v1788712497573!5m2!1sen!2sin",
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
} as const;

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

export const FOOTER_QUICK_LINKS: NavLinkItem[] = [
  { label: "Home", to: "/" },
  { label: "All Services", to: "/services" },
  { label: "Case Studies", to: "/work" },
  { label: "About & Process", to: "/about" },
  { label: "Client Testimonials", to: "/testimonials" },
  { label: "FAQ", to: "/faq" },
  { label: "Schedule Consultation", to: "/contact" },
];
