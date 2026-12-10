import {
  Cable,
  Gamepad2,
  Headphones,
  PlugZap,
  Smartphone,
  Speaker,
  Watch,
  Waypoints,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  cable: Cable,
  "plug-zap": PlugZap,
  headphones: Headphones,
  "gamepad-2": Gamepad2,
  waypoints: Waypoints,
  smartphone: Smartphone,
  speaker: Speaker,
  watch: Watch,
};

export function CategoryIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? Smartphone;
  return <Icon className={className} strokeWidth={1.75} aria-hidden />;
}
