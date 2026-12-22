import {
  Building2,
  Cloud,
  Code2,
  Cpu,
  Eye,
  Factory,
  Globe,
  GraduationCap,
  Headphones,
  Heart,
  HeartPulse,
  Landmark,
  Layers,
  Megaphone,
  MessageSquare,
  PenTool,
  Radio,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Target,
  Truck,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import type { IconName } from "@/types";

const ICON_MAP = {
  code: Code2,
  layers: Layers,
  globe: Globe,
  smartphone: Smartphone,
  cloud: Cloud,
  cpu: Cpu,
  megaphone: Megaphone,
  penTool: PenTool,
  building: Building2,
  zap: Zap,
  messageSquare: MessageSquare,
  wallet: Wallet,
  headphones: Headphones,
  users: Users,
  shield: ShieldCheck,
  target: Target,
  eye: Eye,
  heart: Heart,
  shoppingBag: ShoppingBag,
  heartPulse: HeartPulse,
  graduationCap: GraduationCap,
  landmark: Landmark,
  truck: Truck,
  factory: Factory,
  radio: Radio,
} as const;

interface AppIconProps {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}

export function AppIcon({ name, className = "h-5 w-5", strokeWidth = 1.65 }: AppIconProps) {
  const Component = ICON_MAP[name];
  return <Component className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
