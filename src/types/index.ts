export type IconName =
  | "code"
  | "layers"
  | "globe"
  | "smartphone"
  | "cloud"
  | "cpu"
  | "megaphone"
  | "penTool"
  | "building"
  | "zap"
  | "messageSquare"
  | "wallet"
  | "headphones"
  | "users"
  | "shield"
  | "target"
  | "eye"
  | "heart"
  | "shoppingBag"
  | "heartPulse"
  | "graduationCap"
  | "landmark"
  | "truck"
  | "factory"
  | "radio";

export interface NavLinkItem {
  label: string;
  to: string;
  description?: string;
}

export type ServicePillar = "Engineering" | "Cloud & AI" | "Design & Growth";

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceWorkflowPhase {
  step: string;
  title: string;
  detail: string;
}

export interface ServiceItem {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  pillar: ServicePillar;
  icon: IconName;
  tagline: string;
  summary: string;
  idealFor: string;
  timelineEstimate: string;
  engagementFit: string;
  highlights: string[];
  deliverables: ServiceDeliverable[];
  capabilities: string[];
  techStack: string[];
  workflow: ServiceWorkflowPhase[];
  relatedCaseStudySlug: string;
  faqIds: string[];
}

export interface CaseStudy {
  slug: string;
  code: string;
  title: string;
  category: "ERP" | "Healthcare" | "Education" | "CRM" | "E-Commerce" | "Marketing";
  clientSector: string;
  timeline: string;
  summary: string;
  challenge: string;
  solution: string;
  beforePoints: string[];
  afterPoints: string[];
  architectureNotes: { label: string; detail: string }[];
  outcomeMetric: string;
  outcomeLabel: string;
  image: string;
  imageAlt: string;
  stack: string[];
  serviceSlug: string;
  deliverables: string[];
}

export interface NormalTestimonialAuthor {
  id: string;
  name: string;
  initials: string;
  role: string;
  company: string;
  sector: string;
  engagement: string;
  verified: boolean;
}

export interface VideoTestimonial {
  id: string;
  name: string;
  initials: string;
  role: string;
  company: string;
  sector: string;
  topic: string;
  duration: string;
  recordedYear: string;
  videoUrl?: string;
  posterImage?: string;
  chapters: string[];
}

export type FaqCategory =
  | "General & Discovery"
  | "Pricing, Contracts & IP"
  | "Engineering & Delivery"
  | "Cloud & Security"
  | "AI & Automation"
  | "Marketing & SEO"
  | "Support & SLAs";

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  relatedServiceSlug?: string;
}

export interface FeaturePillar {
  code: string;
  icon: IconName;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  artifact: string;
}

export interface EngagementModel {
  id: string;
  tag: string;
  title: string;
  summary: string;
  featured?: boolean;
  idealFor: string;
  points: string[];
}

export interface TechCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface IndustryItem {
  id: string;
  name: string;
  icon: IconName;
  focus: string;
}

export interface StatMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}
