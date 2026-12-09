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
  /** intrinsic pixel size, used to show each photo at its real proportions */
  width: number;
  height: number;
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
  src: string;
  darkSrc: string;
  /** visible width ÷ height, measured from the rendered logo */
  aspect: number;
  /** share of the visible box that is ink (0–1) */
  density: number;
  /** manual optical correction, default 1 */
  optical?: number;
};
