export type NavItem = {
  label: string;
  href: string;
};

export type HeroContent = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
};

export type ValueItem = {
  title: string;
  description: string;
};

export type Member = {
  name: string;
  role?: string;
  majorYear: string;
  image: string;
  linkedin?: string;
};

export type MemberGroup = {
  title: string;
  members: Member[];
};

export type GalleryItem = {
  src: string;
  alt: string;
  label?: string;
};

export type TimelineItem = {
  title: string;
  date: string;
  details?: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type PlacementLogo = {
  name: string;
  file: string;
};

export const placementLogos = [
  { name: "Apple", src: "/images/placements/apple.svg" },
  { name: "Samsung", src: "/images/placements/samsung.svg" },
  { name: "EY", src: "/images/placements/ey.svg" },
  { name: "Qualcomm", src: "/images/placements/qualcomm.svg" },
  { name: "Invesco", src: "/images/placements/invesco.svg" },
  { name: "Aramco", src: "/images/placements/aramco.svg" },
  { name: "Subaru", src: "/images/placements/subaru.svg" },
  { name: "Strategy&", src: "/images/placements/strategyand.svg" },
  { name: "LG Energy Solution", src: "/images/placements/lg-energy.svg" },
];