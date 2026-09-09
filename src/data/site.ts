import type {
  FAQItem,
  MemberGroup,
  NavItem,
  TimelineItem,
} from "@/types/site";

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Members", href: "/members" },
  { label: "Apply", href: "/apply" },
];

export const siteConfig = {
  name: "Michigan Korean Business Society",
  shortName: "MKoBi",
  email: "michigankobi@gmail.com",
  instagram: "https://www.instagram.com/michigankobi/",
  linkedin: "https://www.linkedin.com/company/michigankobi",
};

export const homeHero = {
  eyebrow: "Michigan Korean Business Society",
  title: "A professional community for ambitious Korean students at Michigan.",
  subtitle:
    "MKoBi brings together students who care about mentorship, professional growth, and building a lasting network rooted in trust and excellence.",
  primaryCta: {
    label: "Apply",
    href: "/apply",
  },
  secondaryCta: {
    label: "Explore MKoBi",
    href: "/about",
  },
};


export const aboutValues = [
  {
    title: "Professional Development",
    description:
      "Support for recruiting, career preparation, and learning from members who have already gone through the process.",
  },
  {
    title: "Network",
    description:
      "A growing community of peers, mentors, alumni, and professionals who help members build meaningful connections.",
  },
  {
    title: "Community",
    description:
      "A culture of consistency, trust, and support that extends beyond one semester or one application cycle.",
  },
];

export const aboutGallery = [
  {
    src: "/images/gallery/gallery-1.png",
    alt: "MKoBi members at a professional event",
    label: "Professional Events",
  },
  {
    src: "/images/gallery/gallery-2.jpeg",
    alt: "MKoBi group gathering",
    label: "Community",
  },
  {
    src: "/images/gallery/gallery-3.jpeg",
    alt: "MKoBi members networking",
    label: "Networking",
  },
  {
    src: "/images/gallery/gallery-4.jpeg",
    alt: "MKoBi members at a club activity",
    label: "always at fishbowl",
  },
];

export const executiveBoard: MemberGroup = {
  title: "Executive Board",
  members: [
    {
      name: "Jinwon Park",
      role: "Co-President",
      majorYear: "Business 2027",
      image: "/images/members/jinwon-park.png",
      linkedin: "https://www.linkedin.com/in/jinwon-park-436a02290/",
    },
    {
      name: "Jiwoo Baik",
      role: "Co-President",
      majorYear: "Economics 2027",
      image: "/images/members/jiwoo-baik.png",
      linkedin: "https://www.linkedin.com/in/jiwoo-baik/",
    },
    {
      name: "Yuna Chung",
      role: "Co-VP",
      majorYear: "Business 2028",
      image: "/images/members/yuna-chung.png",
      linkedin: "https://www.linkedin.com/in/yuna-chung-267381278/",
    },
    {
      name: "Jenny Kim",
      role: "Co-VP",
      majorYear: "Economics 2029",
      image: "/images/members/jenny-kim.png",
      linkedin: "https://www.linkedin.com/feed/",
    },
  ],
};

export const memberGroups: MemberGroup[] = [
  {
    title: "WN 2026",
    members: [
      {
        name: "Sarah Ahn",
        majorYear: "BME 2029",
        image: "/images/members/sarah-ahn.png",
        linkedin: "https://www.linkedin.com/in/sarah-ahn-/",
      },
      {
        name: "Jenny Kim",
        majorYear: "Economics 2029",
        image: "/images/members/jenny-kim.png",
        linkedin: "https://www.linkedin.com/feed/",
      },
      {
        name: "Edric Kim",
        majorYear: "Data Science 2029",
        image: "/images/members/edric-kim.png",
        linkedin: "https://www.linkedin.com/in/edric-kim-63273a3b1/",
      },
      {
        name: "Mac Lee",
        majorYear: "Data Science 2029",
        image: "/images/members/mac-lee.png",
        linkedin: "https://www.linkedin.com/feed/",
      },
      {
        name: "Erica Ma",
        majorYear: "CE 2029",
        image: "/images/members/erica-ma.png",
        linkedin: "https://www.linkedin.com/in/ericajuyeonma/",
      },
    ],
  },
  {
    title: "FA 2025",
    members: [
      {
        name: "Justin Joo",
        majorYear: "IOE 2028",
        image: "/images/members/justin-joo.png",
        linkedin: "https://www.linkedin.com/in/jaehyun-joo-883b51382/",
      },
      {
        name: "Soyeon Kim",
        majorYear: "CS 2028",
        image: "/images/members/soyeon-kim.png",
        linkedin: "https://www.linkedin.com/in/soyeonkm/",
      },
      {
        name: "Sally Koh",
        majorYear: "Data Science 2027",
        image: "/images/members/sally-koh.png",
        linkedin: "https://www.linkedin.com/in/sally-koh/",
      },
      {
        name: "Sol Lee",
        majorYear: "CS 2028",
        image: "/images/members/sol-lee.png",
        linkedin: "https://www.linkedin.com/in/sol-lee-m0760/",
      },
      {
        name: "Seogyeom Kim",
        majorYear: "Cello Performance 2029",
        image: "/images/members/seogyeom-kim.png",
        linkedin: "https://www.linkedin.com/in/seogyeom-kim/",
      },
    ],
  },
  {
    title: "WN 2025",
    members: [
      {
        name: "Michelle Baik",
        majorYear: "Business 2028",
        image: "/images/members/michelle-baik.png",
        linkedin: "https://www.linkedin.com/in/michelle-baik/",
      },
      {
        name: "Jin Wook Shin",
        majorYear: "CE 2026",
        image: "/images/members/jinwook-shin.png",
        linkedin: "https://www.linkedin.com/in/jinwook-shin/",
      },
      {
        name: "Yejun Lee",
        majorYear: "BHS 2027",
        image: "/images/members/yejun-lee.png",
        linkedin: "https://www.linkedin.com/in/yejun1ee/",
      },
      {
        name: "Yuna Chung",
        majorYear: "Business 2028",
        image: "/images/members/yuna-chung.png",
        linkedin: "https://www.linkedin.com/in/yuna-chung-267381278/",
      },
      {
        name: "Edward Park",
        majorYear: "Econ + CogSci 2028",
        image: "/images/members/edward-park.png",
        linkedin: "https://www.linkedin.com/in/jinsong-edward-park-515582253/",
      },
    ],
  },
  {
    title: "FA 2024",
    members: [
      {
        name: "Jiwon Lee",
        majorYear: "IOE 2026",
        image: "/images/members/jiwon-lee.png",
        linkedin: "https://www.linkedin.com/in/jiwon-lee-412572203/",
      },
      {
        name: "Brian Kang",
        majorYear: "Business 2028",
        image: "/images/members/brian-kang.png",
        linkedin: "https://www.linkedin.com/in/sangyeon-kang/",
      },
      {
        name: "Junho Song",
        majorYear: "MechE 2027",
        image: "/images/members/junho-song.png",
        linkedin: "https://www.linkedin.com/in/sjunho/",
      },
      {
        name: "Brian Kim",
        majorYear: "Business 2027",
        image: "/images/members/brian-kim.png",
        linkedin: "https://www.linkedin.com/in/brian-kim11/",
      },
      {
        name: "Joshua Hahn",
        majorYear: "Business 2027",
        image: "/images/members/joshua-hahn.png",
        linkedin: "https://www.linkedin.com/in/joshua-hahn-125308248/",
      },
    ],
  },
  {
    title: "WN 2024",
    members: [
      {
        name: "Hayden Noh",
        majorYear: "CS 2027",
        image: "/images/members/hayden-noh.png",
        linkedin: "https://www.linkedin.com/in/hayden-noh/",
      },
      {
        name: "Matthew Jeong",
        majorYear: "Business 2027",
        image: "/images/members/matthew-jeong.png",
        linkedin: "https://www.linkedin.com/in/matthew-jeong/",
      },
      {
        name: "Jinwon Park",
        majorYear: "Business 2027",
        image: "/images/members/jinwon-park.png",
        linkedin: "https://www.linkedin.com/in/jinwon-park-436a02290/",
      },
      {
        name: "Junseo Lee",
        majorYear: "EE 2027",
        image: "/images/members/junseo-lee.png",
        linkedin: "https://www.linkedin.com/in/junseo-lee-/",
      },
      {
        name: "Eric Kim",
        majorYear: "CE 2027",
        image: "/images/members/eric-kim.png",
        linkedin: "https://www.linkedin.com/in/seonghun-kim-389891261/",
      },
    ],
  },
  {
    title: "FA 2023",
    members: [
      {
        name: "Jiwoo Baik",
        majorYear: "Economics 2027",
        image: "/images/members/jiwoo-baik.png",
        linkedin: "https://www.linkedin.com/in/jiwoo-baik/",
      },
      {
        name: "Hyeri Lee",
        majorYear: "EE 2026",
        image: "/images/members/hyeri-lee.png",
        linkedin: "https://www.linkedin.com/in/leehyeri/",
      },
      {
        name: "Angela Kim",
        majorYear: "MAcc 2026",
        image: "/images/members/angela-kim.png",
        linkedin: "https://www.linkedin.com/in/iamtaeng/",
      },
    ],
  },
];

export const interestFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSdnKUjBCC3SumvWbGXrxaqjqqlIwJBReWpWZrkh7nRH2sLkkQ/viewform?usp=dialog";

export const applicationFormUrl =
  "https://forms.gle/7HU4uaEjyCKyTJKw9";

export const applicationTimeline: TimelineItem[] = [
  { title: "Mass Meeting", date: "Sept 9", details: "MH 2407 · 7–8 PM" },
  { title: "Speed Dating", date: "Sept 15", details: "MH 2407 · 8–9:30 PM" },
  { title: "Applications Due", date: "Sept 18", details: "11:59 PM EST" },
  { title: "Interviews", date: "Sept 21-22", details: "Invite only" },
];

export const faqs: FAQItem[] = [
  {
    question: "Can only business majors join?",
    answer:
      "No. We welcome students from a wide range of majors who align with our goals and values.",
  },
  {
    question: "Can I apply if I am not a freshman?",
    answer:
      "Yes. We consider applicants from different class years.",
  },
];

export const placementLogos = [
  { name: "Apple", file: "apple.svg" },
  { name: "Capital One", file: "capital-one.svg" },
  { name: "Estee Lauder", file: "estee-lauder.svg" },
  { name: "EY", file: "ey.svg" },
  { name: "FactSet", file: "factset.svg" },
  { name: "Invesco", file: "invesco.svg" },
  { name: "LG Energy Solution", file: "lg-energy.svg" },
  { name: "Palantir", file: "palantir.svg" },
  { name: "Samsung", file: "samsung.svg" },
  { name: "Strategy&", file: "strategy-and.svg" },
  { name: "Subaru", file: "subaru.svg" },
  { name: "Tesla", file: "tesla.svg" },
  { name: "Aramco", file: "aramco.svg" },
  { name: "PwC", file: "pwc.svg" },
  { name: "qualcomm", file: "qualcomm.svg" },
  { name: "BCG", file: "bcg.svg" },
];

export const founders: MemberGroup = {
  title: "Founders",
  members: [
    {
      name: "Somin Park",
      role: "Co-Founder",
      majorYear: "Business + CS 2025",
      image: "/images/members/somin-park.png",
      linkedin: "https://www.linkedin.com/in/sominpark02/",
    },
    {
      name: "Michael Kim",
      role: "Co-Founder",
      majorYear: "Business 2025",
      image: "/images/members/michael-kim.png",
      linkedin: "https://www.linkedin.com/in/michaelyskim/",
    },
    {
      name: "Joon Choi",
      role: "Founding Vice President",
      majorYear: "CS 2024",
      image: "/images/members/joon-choi.png",
      linkedin: "https://www.linkedin.com/in/joonchoi29/",
    },
  ],
};