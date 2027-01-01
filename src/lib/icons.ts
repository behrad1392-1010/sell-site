// رجیستری آیکون — نام → کامپوننت lucide (برای نمایش داده‌محور مثل خدمات)
import {
  ShoppingBag,
  Building2,
  User,
  GraduationCap,
  LayoutDashboard,
  Sparkles,
  PenTool,
  Code2,
  Accessibility,
  Rocket,
  MessagesSquare,
  ShieldCheck,
  Palette,
  Search,
  Smartphone,
  Gauge,
  Handshake,
  Lightbulb,
  Layers,
  Target,
  Clock,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";

export const ICONS = {
  ShoppingBag,
  Building2,
  User,
  GraduationCap,
  LayoutDashboard,
  Sparkles,
  PenTool,
  Code2,
  Accessibility,
  Rocket,
  MessagesSquare,
  ShieldCheck,
  Palette,
  Search,
  Smartphone,
  Gauge,
  Handshake,
  Lightbulb,
  Layers,
  Target,
  Clock,
  CheckCircle2,
} as const;

export type IconName = keyof typeof ICONS;

/** آیکون با نام امن (اگر نام ناشناخته بود، Lightbulb برمی‌گرداند) */
export function getIcon(name?: string | null): LucideIcon {
  if (name && name in ICONS) return ICONS[name as IconName];
  return Lightbulb;
}
