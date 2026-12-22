import type { NormalTestimonialAuthor, VideoTestimonial } from "@/types";
import { assetUrl } from "@/utils/assetUrl";

/**
 * Normal testimonials strictly display ONLY who made the testimonial
 * (name, role, company, sector, engagement context) — zero quote text or comments.
 */
export const NORMAL_TESTIMONIAL_AUTHORS: NormalTestimonialAuthor[] = [
  {
    id: "nt-1",
    name: "Abhishek Atta",
    initials: "AA",
    role: "Founder & CEO",
    company: "Rhythm OO Ratri",
    sector: "Media & Digital Platform",
    engagement: "Custom Web & Digital Solution",
    verified: true,
  },
  {
    id: "nt-2",
    name: "Rajesh Khatua",
    initials: "RK",
    role: "Founder",
    company: "Audio Pulse",
    sector: "Audio & Consumer Brand",
    engagement: "Software & Digital Strategy",
    verified: true,
  },
  {
    id: "nt-3",
    name: "Sankha Subhra Sahoo",
    initials: "SS",
    role: "CEO",
    company: "Sirshti Green Energy Solutions",
    sector: "Clean Energy",
    engagement: "Web Redevelopment & Lead Funnel",
    verified: true,
  },
  {
    id: "nt-4",
    name: "Priya Nair",
    initials: "PN",
    role: "Managing Director",
    company: "MedAxis",
    sector: "Healthcare",
    engagement: "Healthcare Management System",
    verified: true,
  },
  {
    id: "nt-5",
    name: "Daljeet Singh",
    initials: "DS",
    role: "Managing Director",
    company: "Bently Spices",
    sector: "Retail & Distribution",
    engagement: "Customized Retail ERP Platform",
    verified: true,
  },
  {
    id: "nt-6",
    name: "Sukhjinder Baath",
    initials: "SB",
    role: "Director",
    company: "Prime Safety & Compliance",
    sector: "Compliance & Consulting",
    engagement: "Brand Identity & Digital Marketing",
    verified: true,
  },
];

/**
 * Video testimonials catalog.
 * Attach a real `videoUrl` (MP4 or YouTube/Vimeo embed URL) to enable direct playback in the modal.
 */
export const VIDEO_TESTIMONIALS: VideoTestimonial[] = [
  {
    id: "vt-1",
    name: "Sankha Subhra Sahoo",
    initials: "SS",
    role: "CEO",
    company: "Sirshti Green Energy Solutions",
    sector: "Clean Energy",
    topic: "Web Platform Modernization & Lead Generation Setup",
    duration: "02:14",
    recordedYear: "2026",
    posterImage: assetUrl("assets/images/case-marketing.jpg"),
    chapters: ["Website Architecture", "Lead Funnel Setup", "Ad Profile Launch"],
  },
  {
    id: "vt-2",
    name: "Daljeet Singh",
    initials: "DS",
    role: "Managing Director",
    company: "Bently Spices",
    sector: "Retail & Distribution",
    topic: "Scaling Multi-Store Retail Operations with Custom ERP",
    duration: "02:48",
    recordedYear: "2026",
    posterImage: assetUrl("assets/images/case-retail.jpg"),
    chapters: ["Inventory Consolidation", "Sales & Purchase Flows", "Daily Reporting"],
  },
  {
    id: "vt-3",
    name: "Priya Nair",
    initials: "PN",
    role: "Managing Director",
    company: "MedAxis",
    sector: "Healthcare",
    topic: "Unifying Clinic Appointments, Billing & Patient Records",
    duration: "01:56",
    recordedYear: "2026",
    posterImage: assetUrl("assets/images/case-healthcare.jpg"),
    chapters: ["Clinic Onboarding", "Doctor Scheduling", "Consolidated Reporting"],
  },
  {
    id: "vt-4",
    name: "Sukhjinder Baath",
    initials: "SB",
    role: "Director",
    company: "Prime Safety & Compliance",
    sector: "Compliance & Consulting",
    topic: "Building Digital Presence & Strategic Client Acquisition",
    duration: "02:05",
    recordedYear: "2026",
    posterImage: assetUrl("assets/images/case-crm.jpg"),
    chapters: ["Brand Positioning", "Digital Visibility", "Audience Reach"],
  },
];
