import type {
  FAQItem,
  GalleryItem,
  MemberGroup,
  NavItem,
  PlacementLogo,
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
  title: "Find your people at Michigan.",
  primaryCta: { label: "Join MKoBi", href: "/apply" },
  secondaryCta: { label: "About us", href: "/about" },
  image: {
    src: "/images/hero/f26-everyone.jpg",
    alt: "MKoBi members in business attire posing together on a campus staircase",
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

export const lifeGallery: GalleryItem[] = [
  { src: "/images/gallery/socials/potluck.jpg", alt: "MKoBi members crowded together on a couch at a holiday potluck", width: 1400, height: 1050 },
  { src: "/images/gallery/families/gsoju-fam.jpg", alt: "MKoBi family members sharing a Korean barbecue dinner", width: 1400, height: 1050 },
  { src: "/images/gallery/socials/jin-matt.jpg", alt: "Two members walking barefoot across the sand dunes", width: 1050, height: 1400 },
  { src: "/images/gallery/retreat/cube-mt.jpg", alt: "The club gathered around the Cube on central campus during a retreat", width: 540, height: 420 },
  { src: "/images/gallery/socials/ross-elevator.jpg", alt: "Members posing in a mirrored elevator at Ross", width: 1050, height: 1400 },
  { src: "/images/gallery/professional/capstone-proj.jpg", alt: "Members presenting a capstone project in a lecture room", width: 1400, height: 1050 },
  { src: "/images/gallery/socials/welcome-icecream.jpg", alt: "Members outside an ice cream shop at night for a welcome event", width: 1400, height: 1050 },
  { src: "/images/gallery/families/mkolit-fam-2.jpg", alt: "Family members jumping for a photo on the Diag at night", width: 1400, height: 1050 },
  { src: "/images/gallery/socials/potluck-spread.jpg", alt: "A table full of homemade dishes at a potluck", width: 1050, height: 1400 },
  { src: "/images/gallery/retreat/mt-lunch.jpg", alt: "Members sharing a Korean lunch spread during a retreat", width: 1400, height: 1050 },
  { src: "/images/gallery/coffee-chats/as-cc.jpg", alt: "Two members grabbing coffee on a walk around campus", width: 1400, height: 1050 },
  { src: "/images/gallery/socials/hide-and-seek.jpg", alt: "A big group selfie after a game of hide and seek", width: 1400, height: 1050 },
  { src: "/images/gallery/gallery-4.jpg", alt: "Members studying together at the Fishbowl", width: 1800, height: 1350 },
  { src: "/images/gallery/families/mkoboost-fam.jpg", alt: "Family members holding ice cream cones downtown", width: 1400, height: 1050 },
];

export const aboutGallery: GalleryItem[] = [
  { src: "/images/gallery/gallery-1.jpg", alt: "MKoBi members in suits relaxing on a campus staircase", width: 1800, height: 1199 },
  { src: "/images/gallery/retreat/mt-dinner.jpg", alt: "A long table of members at a retreat dinner", width: 1050, height: 1400 },
  { src: "/images/gallery/gallery-2.jpg", alt: "Members sharing pizza at a long table", width: 1800, height: 1350 },
  { src: "/images/gallery/gallery-3.jpg", alt: "Members networking in a classroom", width: 1800, height: 1350 },
  { src: "/images/gallery/socials/solyn-popup.jpg", alt: "Members running a pop-up project in a cafe space", width: 1050, height: 1400 },
  { src: "/images/gallery/gallery-4.jpg", alt: "Members studying together at the Fishbowl", width: 1800, height: 1350 },
];

export const newestCohort = {
  title: "FA 2026",
  image: {
    src: "/images/cohorts/f26-prof.jpg",
    alt: "The five members of MKoBi's Fall 2026 cohort in business attire on a staircase",
  },
};

export const executiveBoard: MemberGroup = {
  title: "Executive Board",
  members: [
    {
      name: "Jinwon Park",
      role: "Co-President",
      majorYear: "Business 2027",
      image: "/images/members/jin-park.jpg",
      linkedin: "https://www.linkedin.com/in/jinwon-park-436a02290/",
    },
    {
      name: "Jiwoo Baik",
      role: "Co-President",
      majorYear: "Economics 2027",
      image: "/images/members/jiwoo-baik.jpg",
      linkedin: "https://www.linkedin.com/in/jiwoo-baik/",
    },
    {
      name: "Yuna Chung",
      role: "Co-VP",
      majorYear: "Business 2028",
      image: "/images/members/yuna-chung.jpg",
      linkedin: "https://www.linkedin.com/in/yuna-chung-267381278/",
    },
    {
      name: "Jenny Kim",
      role: "Co-VP",
      majorYear: "Economics 2029",
      image: "/images/members/jenny-kim.jpg",
      linkedin: "https://www.linkedin.com/feed/",
    },
  ],
};

export const memberGroups: MemberGroup[] = [
  {
    title: "FA 2026",
    members: [
      {
        name: "Grace Chang",
        majorYear: "Art & Design 2030",
        image: "/images/members/grace-chang.jpg",
        linkedin: "https://www.linkedin.com/in/grace-chang-7b6378442/",
      },
      {
        name: "Kevin Shim",
        majorYear: "CS 2029",
        image: "/images/members/kevin-shim.jpg",
        linkedin: "https://www.linkedin.com/in/kevinshm/",
      },
      {
        name: "Heesoon Park",
        majorYear: "Business & CS 2030",
        image: "/images/members/heesoon-park.jpg",
        linkedin: "https://www.linkedin.com/in/heesoonpark6867/",
      },
      {
        name: "Adrian Kim",
        majorYear: "Economics 2029",
        image: "/images/members/adrian-kim.jpg",
        linkedin: "https://www.linkedin.com/in/adrianjkim/",
      },
      {
        name: "Minseo Kang",
        majorYear: "Business 2030",
        image: "/images/members/minseo-kang.jpg",
        linkedin: "https://www.linkedin.com/in/minseo-kang-8027212aa/",
      },
    ],
  },
  {
    title: "WN 2026",
    members: [
      {
        name: "Sarah Ahn",
        majorYear: "BME 2029",
        image: "/images/members/sarah-ahn.jpg",
        linkedin: "https://www.linkedin.com/in/sarah-ahn-/",
      },
      {
        name: "Jenny Kim",
        majorYear: "Economics 2029",
        image: "/images/members/jenny-kim.jpg",
        linkedin: "https://www.linkedin.com/feed/",
      },
      {
        name: "Edric Kim",
        majorYear: "Data Science 2029",
        image: "/images/members/edric-kim.jpg",
        linkedin: "https://www.linkedin.com/in/edric-kim-63273a3b1/",
      },
      {
        name: "Mac Lee",
        majorYear: "Data Science 2029",
        image: "/images/members/mac-lee.jpg",
        linkedin: "https://www.linkedin.com/feed/",
      },
      {
        name: "Erica Ma",
        majorYear: "CE 2029",
        image: "/images/members/erica-ma.jpg",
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
        image: "/images/members/justin-joo.jpg",
        linkedin: "https://www.linkedin.com/in/jaehyun-joo-883b51382/",
      },
      {
        name: "Soyeon Kim",
        majorYear: "CS 2028",
        image: "/images/members/soyeon-kim.jpg",
        linkedin: "https://www.linkedin.com/in/soyeonkm/",
      },
      {
        name: "Sally Koh",
        majorYear: "Data Science 2027",
        image: "/images/members/sally-koh.jpg",
        linkedin: "https://www.linkedin.com/in/sally-koh/",
      },
      {
        name: "Sol Lee",
        majorYear: "CS 2028",
        image: "/images/members/sol-lee.jpg",
        linkedin: "https://www.linkedin.com/in/sol-lee-m0760/",
      },
      {
        name: "Seogyeom Kim",
        majorYear: "Cello Performance 2029",
        image: "/images/members/seogyeom-kim.jpg",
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
        image: "/images/members/michelle-baik.jpg",
        linkedin: "https://www.linkedin.com/in/michelle-baik/",
      },
      {
        name: "Jin Wook Shin",
        majorYear: "CE 2026",
        image: "/images/members/jinwook-shin.jpg",
        linkedin: "https://www.linkedin.com/in/jinwook-shin/",
      },
      {
        name: "Yejun Lee",
        majorYear: "BHS 2027",
        image: "/images/members/yejun-lee.jpg",
        linkedin: "https://www.linkedin.com/in/yejun1ee/",
      },
      {
        name: "Yuna Chung",
        majorYear: "Business 2028",
        image: "/images/members/yuna-chung.jpg",
        linkedin: "https://www.linkedin.com/in/yuna-chung-267381278/",
      },
      {
        name: "Edward Park",
        majorYear: "Econ + CogSci 2028",
        image: "/images/members/edward-park.jpg",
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
        image: "/images/members/jiwon-lee.jpg",
        linkedin: "https://www.linkedin.com/in/jiwon-lee-412572203/",
      },
      {
        name: "Brian Kang",
        majorYear: "Business 2028",
        image: "/images/members/brian-kang.jpg",
        linkedin: "https://www.linkedin.com/in/sangyeon-kang/",
      },
      {
        name: "Junho Song",
        majorYear: "MechE 2027",
        image: "/images/members/junho-song.jpg",
        linkedin: "https://www.linkedin.com/in/sjunho/",
      },
      {
        name: "Brian Kim",
        majorYear: "Business 2027",
        image: "/images/members/brian-kim.jpg",
        linkedin: "https://www.linkedin.com/in/brian-kim11/",
      },
      {
        name: "Joshua Hahn",
        majorYear: "Business 2027",
        image: "/images/members/josh-hahn.jpg",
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
        image: "/images/members/hayden-noh.jpg",
        linkedin: "https://www.linkedin.com/in/hayden-noh/",
      },
      {
        name: "Matthew Jeong",
        majorYear: "Business 2027",
        image: "/images/members/matt-jeong.jpg",
        linkedin: "https://www.linkedin.com/in/matthew-jeong/",
      },
      {
        name: "Jinwon Park",
        majorYear: "Business 2027",
        image: "/images/members/jin-park.jpg",
        linkedin: "https://www.linkedin.com/in/jinwon-park-436a02290/",
      },
      {
        name: "Junseo Lee",
        majorYear: "EE 2027",
        image: "/images/members/junseo-lee.jpg",
        linkedin: "https://www.linkedin.com/in/junseo-lee-/",
      },
      {
        name: "Eric Kim",
        majorYear: "CE 2027",
        image: "/images/members/eric-kim.jpg",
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
        image: "/images/members/jiwoo-baik.jpg",
        linkedin: "https://www.linkedin.com/in/jiwoo-baik/",
      },
      {
        name: "Hyeri Lee",
        majorYear: "EE 2026",
        image: "/images/members/hyeri-lee.jpg",
        linkedin: "https://www.linkedin.com/in/leehyeri/",
      },
      {
        name: "Angela Kim",
        majorYear: "MAcc 2026",
        image: "/images/members/angela-kim.jpg",
        linkedin: "https://www.linkedin.com/in/iamtaeng/",
      },
    ],
  },
];

// Fall 2026 application form, kept for reference; applications are closed.
export const applicationFormUrl =
  "https://forms.gle/7HU4uaEjyCKyTJKw9";

export const recruitment = {
  cycle: "WN27",
  status: "Check back soon for WN27 recruitment info.",
};

export const applicationSteps: TimelineItem[] = [
  { title: "Mass Meeting", date: "TBA" },
  { title: "Speed Dating", date: "TBA" },
  { title: "Applications Due", date: "TBA" },
  { title: "Interviews", date: "TBA", details: "Invite only" },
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

// aspect = visible width / height; density = share of that box that is ink.
// Both were measured by rendering each file, and drive optical sizing in PlacementMarquee.
// optical = hand-tuned correction after viewing them side by side (bold wordmarks down, thin marks up).
export const placementLogos: PlacementLogo[] = [
  { name: "Apple", src: "/images/placements/apple.svg", darkSrc: "/images/placements-bw/apple-bw.svg", aspect: 0.81, density: 0.63, optical: 1.1 },
  { name: "Capital One", src: "/images/placements/capital-one.svg", darkSrc: "/images/placements-bw/capital-one-bw.svg", aspect: 2.79, density: 0.26 },
  { name: "Estée Lauder", src: "/images/placements/estee-lauder.svg", darkSrc: "/images/placements-bw/estee-lauder-bw.svg", aspect: 1.67, density: 0.18 },
  { name: "EY", src: "/images/placements/ey.svg", darkSrc: "/images/placements-bw/ey-bw.svg", aspect: 1.2, density: 0.28 },
  { name: "FactSet", src: "/images/placements/factset.svg", darkSrc: "/images/placements-bw/factset-bw.svg", aspect: 5.15, density: 0.49, optical: 0.84 },
  { name: "Ford", src: "/images/placements/ford.svg", darkSrc: "/images/placements-bw/ford-bw.svg", aspect: 2.78, density: 0.79, optical: 1.15 },
  { name: "Invesco", src: "/images/placements/invesco.svg", darkSrc: "/images/placements-bw/invesco-bw.svg", aspect: 5.85, density: 0.33, optical: 0.9 },
  { name: "LG Energy Solution", src: "/images/placements/lg-energy.svg", darkSrc: "/images/placements-bw/lg-energy-bw.svg", aspect: 8.06, density: 0.35, optical: 1.12 },
  { name: "Palantir", src: "/images/placements/palantir.svg", darkSrc: "/images/placements-bw/palantir-bw.svg", aspect: 4.18, density: 0.3 },
  { name: "Samsung", src: "/images/placements/samsung.svg", darkSrc: "/images/placements-bw/samsung-bw.svg", aspect: 6.51, density: 0.54, optical: 0.86 },
  { name: "Strategy&", src: "/images/placements/strategy-and.svg", darkSrc: "/images/placements-bw/strategy-and-bw.svg", aspect: 4.7, density: 0.36 },
  { name: "Subaru", src: "/images/placements/subaru.png", darkSrc: "/images/placements-bw/subaru-bw.png", aspect: 1.67, density: 0.54 },
  { name: "Tesla", src: "/images/placements/tesla.svg", darkSrc: "/images/placements-bw/tesla-bw.svg", aspect: 0.77, density: 0.2, optical: 1.1 },
  { name: "Aramco", src: "/images/placements/aramco.svg", darkSrc: "/images/placements-bw/aramco-bw.svg", aspect: 3.31, density: 0.42, optical: 1.1 },
  { name: "PwC", src: "/images/placements/pwc.svg", darkSrc: "/images/placements-bw/pwc-bw.svg", aspect: 2.07, density: 0.27 },
  { name: "Qualcomm", src: "/images/placements/qualcomm.svg", darkSrc: "/images/placements-bw/qualcomm-bw.svg", aspect: 5.43, density: 0.31 },
  { name: "BCG", src: "/images/placements/bcg.svg", darkSrc: "/images/placements-bw/bcg-bw.svg", aspect: 2.45, density: 0.56 },
];

export const founders: MemberGroup = {
  title: "Founders",
  members: [
    {
      name: "Somin Park",
      role: "Co-Founder",
      majorYear: "Business + CS 2025",
      image: "/images/members/somin-park.jpg",
      linkedin: "https://www.linkedin.com/in/sominpark02/",
    },
    {
      name: "Michael Kim",
      role: "Co-Founder",
      majorYear: "Business 2025",
      image: "/images/members/michael-kim.jpg",
      linkedin: "https://www.linkedin.com/in/michaelyskim/",
    },
    {
      name: "Joon Choi",
      role: "Founding Vice President",
      majorYear: "CS 2024",
      image: "/images/members/joon-choi.jpg",
      linkedin: "https://www.linkedin.com/in/joonchoi29/",
    },
  ],
};