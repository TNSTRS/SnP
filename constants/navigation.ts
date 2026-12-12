import {
  Home,
  Trophy,
  Gamepad2,
  ShoppingBag,
  Store,
  Grid2X2,
  type LucideIcon,
} from "lucide-react";

export interface NavigationItem {
  name: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export const navigationItems: NavigationItem[] = [
  {
    name: "Discover",
    href: "/",
    icon: Home,
  },
  {
    name: "Compete",
    href: "/compete",
    icon: Trophy,
  },
  {
    name: "Free Zone",
    href: "/free-zone",
    icon: Gamepad2,
    badge: "PLAY",
  },
  {
    name: "Marketplace",
    href: "/marketplace",
    icon: ShoppingBag,
  },
  {
    name: "Stores",
    href: "/stores",
    icon: Store,
  },
  {
    name: "Categories",
    href: "/categories",
    icon: Grid2X2,
  },
];