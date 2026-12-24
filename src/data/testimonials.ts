import type { NormalTestimonialAuthor, VideoTestimonial } from "@/types";
import { assetUrl } from "@/utils/assetUrl";

/**
 * Client logo directory — uniform 800x440 PNG logos on warm #F4F1EA backing
 * matched to the website palette, without individual executive names or roles.
 */
export const NORMAL_TESTIMONIAL_AUTHORS: NormalTestimonialAuthor[] = [
  {
    id: "nt-1",
    company: "Rhythm OO Ratri",
    sector: "Media & Digital Platform",
    engagement: "Custom Web & Digital Solution",
    logo: assetUrl("assets/images/logos/rhythm-oo-ratri.png"),
  },
  {
    id: "nt-2",
    company: "Audio Pulse",
    sector: "Audio & Consumer Brand",
    engagement: "Software & Digital Strategy",
    logo: assetUrl("assets/images/logos/audio-pulse-mark.png"),
  },
  {
    id: "nt-3",
    company: "Srishti Green Energy Solutions",
    sector: "Clean Energy",
    engagement: "Web Redevelopment & Lead Funnel",
    logo: assetUrl("assets/images/logos/srishti-green-energy.png"),
  },
  {
    id: "nt-4",
    company: "MedAxis",
    sector: "Healthcare",
    engagement: "Healthcare Management System",
    logo: assetUrl("assets/images/logos/medaxis.png"),
  },
  {
    id: "nt-5",
    company: "Bentley Spices",
    sector: "Retail & Distribution",
    engagement: "Customized Retail ERP Platform",
    logo: assetUrl("assets/images/logos/bentley-spices.png"),
  },
  {
    id: "nt-6",
    company: "Prime Safety & Compliance",
    sector: "Compliance & Consulting",
    engagement: "Brand Identity & Digital Marketing",
    logo: assetUrl("assets/images/logos/prime-safety-compliance.png"),
  },
  {
    id: "nt-7",
    company: "Arghya Engineering",
    sector: "Manufacturing · uPVC Doors & Windows",
    engagement: "Custom Web & Digital Solution",
    logo: assetUrl("assets/images/logos/arghya-engineering.png"),
  },
  {
    id: "nt-8",
    company: "Calcutta Sweets & Savouries",
    sector: "Food & Hospitality",
    engagement: "Brand Identity & Digital Platform",
    logo: assetUrl("assets/images/logos/calcutta-sweets-savouries.png"),
  },
  {
    id: "nt-9",
    company: "ShreeNex.digital",
    sector: "Digital Solutions & Consulting",
    engagement: "Brand & Digital Platform",
    logo: assetUrl("assets/images/logos/shreenex-digital.png"),
  },
  {
    id: "nt-10",
    company: "Kangaroo Estate",
    sector: "Real Estate & Property",
    engagement: "Web Platform & Lead Pipeline",
    logo: assetUrl("assets/images/logos/kangaroo-estate.png"),
  },
];

export const CLIENT_DESTINATIONS: Record<string, { to: string; hint: string }> = {
  "nt-1": { to: "/testimonials/?client=nt-1", hint: "Client logo" },
  "nt-2": { to: "/testimonials/?client=nt-2", hint: "Client logo" },
  "nt-3": { to: "/testimonials/?client=nt-3", hint: "Client logo" },
  "nt-4": { to: "/work/healthcare-management-system/", hint: "Read case study" },
  "nt-5": { to: "/work/retail-erp-platform/", hint: "Read case study" },
  "nt-6": { to: "/work/digital-marketing-campaign/", hint: "Read case study" },
  "nt-7": { to: "/testimonials/?client=nt-7", hint: "Client logo" },
  "nt-8": { to: "/testimonials/?client=nt-8", hint: "Client logo" },
  "nt-9": { to: "/testimonials/?client=nt-9", hint: "Client logo" },
  "nt-10": { to: "/testimonials/?client=nt-10", hint: "Client logo" },
};

export function getClientDestination(clientId: string): { to: string; hint: string } {
  return (
    CLIENT_DESTINATIONS[clientId] ?? {
      to: `/testimonials/?client=${clientId}`,
      hint: "Client logo",
    }
  );
}

/**
 * Video testimonials catalog.
 * Attach a real `videoUrl` (MP4 or YouTube/Vimeo embed URL) to enable direct playback in the modal.
 */
export const VIDEO_TESTIMONIALS: VideoTestimonial[] = [
  {
    id: "vt-1",
    company: "Srishti Green Energy Solutions",
    sector: "Clean Energy",
    logo: assetUrl("assets/images/logos/srishti-green-energy.png"),
    topic: "Web Platform Modernization & Lead Generation Setup",
    duration: "02:14",
    posterImage: assetUrl("assets/images/case-marketing.jpg"),
    chapters: ["Website Architecture", "Lead Funnel Setup", "Ad Profile Launch"],
  },
  {
    id: "vt-2",
    company: "Bentley Spices",
    sector: "Retail & Distribution",
    logo: assetUrl("assets/images/logos/bentley-spices.png"),
    topic: "Scaling Multi-Store Retail Operations with Custom ERP",
    duration: "02:48",
    posterImage: assetUrl("assets/images/case-retail.jpg"),
    chapters: ["Inventory Consolidation", "Sales & Purchase Flows", "Daily Reporting"],
  },
  {
    id: "vt-3",
    company: "MedAxis",
    sector: "Healthcare",
    logo: assetUrl("assets/images/logos/medaxis.png"),
    topic: "Unifying Clinic Appointments, Billing & Patient Records",
    duration: "01:56",
    posterImage: assetUrl("assets/images/case-healthcare.jpg"),
    chapters: ["Clinic Onboarding", "Doctor Scheduling", "Consolidated Reporting"],
  },
  {
    id: "vt-4",
    company: "Prime Safety & Compliance",
    sector: "Compliance & Consulting",
    logo: assetUrl("assets/images/logos/prime-safety-compliance.png"),
    topic: "Building Digital Presence & Strategic Client Acquisition",
    duration: "02:05",
    posterImage: assetUrl("assets/images/case-crm.jpg"),
    chapters: ["Brand Positioning", "Digital Visibility", "Audience Reach"],
  },
];
