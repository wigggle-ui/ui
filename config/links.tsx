import {
  BadgePercentIcon,
  BookOpenTextIcon,
  CalendarIcon,
  ChartNoAxesCombinedIcon,
  CirclePlayIcon,
  Clock3Icon,
  CloudSunIcon,
  DollarSignIcon,
  GitCompareArrowsIcon,
  GoalIcon,
  LayoutDashboardIcon,
  LayoutGridCirclesIcon,
  TrophyIcon,
  WalletIcon,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Icons } from "@/components/icons";
import type { LinkItem } from "@/types";

export const MENU_LINKS: LinkItem[] = [
  {
    href: "/",
    icon: <Icons.Logo />,
    shortcut: "GH",
    title: "Home",
  },
  {
    href: "/docs",
    icon: <BookOpenTextIcon />,
    shortcut: "GD",
    title: "Docs",
  },
  {
    href: "/widgets",
    icon: <LayoutGridCirclesIcon />,
    shortcut: "GW",
    title: "Widgets",
  },
  {
    href: "/sponsors",
    icon: <DollarSignIcon />,
    shortcut: "GS",
    title: "Sponsors",
  },
  {
    href: "/contributors",
    icon: <GitCompareArrowsIcon />,
    shortcut: "GC",
    title: "Contributors",
  },
  // {
  //   href: "/playground",
  //   icon: <Gamepad2Icon />,
  //   shortcut: "GP",
  //   title: "Playground",
  // },

  // {
  //   href: "/testimonials",
  //   icon: <SpeechIcon />,
  //   shortcut: "GT",
  //   title: "Testimonials",
  // },
  // {
  //   href: "/changelog",
  //   icon: <ScrollTextIcon />,
  //   shortcut: "GC",
  //   title: "Changelog",
  // },
];

type WidgetCategoryLinkItem = Omit<LinkItem, "icon"> & { icon: LucideIcon };

export const WIDGET_CATEGORY_LINKS: WidgetCategoryLinkItem[] = [
  // keep the categories sorted in alphabetical order by category name
  {
    href: "/widgets/calendar",
    icon: CalendarIcon,
    title: "Calendar",
  },
  {
    href: "/widgets/clock",
    icon: Clock3Icon,
    title: "Clock",
  },
  {
    href: "/widgets/dashboard",
    icon: LayoutDashboardIcon,
    title: "Dashboard",
  },
  {
    href: "/widgets/finance",
    icon: WalletIcon,
    title: "Finance",
  },
  {
    href: "/widgets/media",
    icon: CirclePlayIcon,
    title: "Media",
  },
  {
    href: "/widgets/productivity",
    icon: GoalIcon,
    title: "Productivity",
  },
  {
    href: "/widgets/sale",
    icon: BadgePercentIcon,
    title: "Sale",
  },
  {
    href: "/widgets/sports",
    icon: TrophyIcon,
    title: "Sports",
  },
  {
    href: "/widgets/stocks",
    icon: ChartNoAxesCombinedIcon,
    title: "Stocks",
  },
  {
    href: "/widgets/weather",
    icon: CloudSunIcon,
    title: "Weather",
  },
];

export const SOCIAL_LINKS: LinkItem[] = [
  {
    href: "https://x.com/henil106",
    icon: <Icons.X />,
    title: "X",
  },
  {
    href: "https://github.com/henilshahdev",
    icon: <Icons.GitHub />,
    title: "GitHub",
  },
  {
    href: "https://linkedin.com/in/henilshahdev",
    icon: <Icons.Apple />,
    title: "LinkedIn",
  },
];
