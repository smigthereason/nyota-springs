export type NavigationItem = {
  label: string;
  href: string;
  expandable?: boolean;
};

export const navigationItems: NavigationItem[] = [
  { label: "Home", href: "/", expandable: true },
  { label: "The Camp", href: "/the-camp" },
  { label: "Accommodation", href: "/accommodation", expandable: true },
  { label: "Experiences", href: "/experiences", expandable: true },
  { label: "Conservation", href: "/conservation", expandable: true },
  { label: "Journal", href: "/journal" },
];
