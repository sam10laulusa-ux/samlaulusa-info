export const person = {
  name: "Sam Laulusa",
  location: "Stafford, Virginia",
  email: "sam10laulusa@outlook.com",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/sam-laulusa" },
    { label: "Instagram", url: "https://www.instagram.com/samlaulusa/" },
    { label: "X", url: "https://x.com/SLaulusa" },
  ],
};

export const shortBio =
  "Sam Laulusa runs Makaia Sportswear, a custom apparel company he founded in 2025. He serves on the board of Utah Rugby League and leads the league’s marketing and design. He lives in Stafford, Virginia.";

export interface Experience {
  org: string;
  role: string;
  dates: string;
  location?: string;
  summary: string;
  detail?: string;
  project?: { path: string; label: string };
}

export const experience: Experience[] = [
  {
    org: "Makaia Sportswear",
    role: "Founder",
    dates: "Aug 2025 – present",
    summary:
      "I design uniforms for teams and schools and negotiate prices with manufacturers. I use AI to help write the code for Makaia’s online stores.",
    detail:
      "Teams review my mockups and confirm sizes and quantities before I place an order. I work out order minimums with suppliers and oversee production.",
    project: { path: "/portfolio/makaia-sportswear", label: "Uniform designs" },
  },
  {
    org: "Utah Rugby League",
    role: "Board Member, Marketing and Design Lead",
    dates: "2026 – present",
    summary:
      "I designed the league and club logos. I run the social media accounts for Utah Rugby League and the Lehi Raiders.",
    detail:
      "I make game day graphics and recruitment posts. I also photograph league events and prepare presentations for potential sponsors.",
    project: {
      path: "/portfolio/utah-rugby-league",
      label: "League and club logos",
    },
  },
  {
    org: "Community Solutions & Sales (An Associa Company)",
    role: "Community Association Manager",
    dates: "Past role · started Dec 2025",
    location: "Draper, UT",
    summary:
      "I ran meetings and prepared budgets for HOA and condo boards. I worked with contractors on repairs.",
    detail:
      "I answered homeowners’ questions and kept meeting records. For maintenance projects, I collected bids and managed contracts. I also handled insurance and compliance matters.",
  },
  {
    org: "AWC",
    role: "Paralegal",
    dates: "Dec 2024 – Dec 2025",
    summary:
      "I prepared legal documents and maintained confidential case files. I tracked deadlines and shared case updates with attorneys and clients.",
    detail: "I also researched cases and wrote to outside agencies.",
  },
  {
    org: "Seminaries and Institutes of Religion, The Church of Jesus Christ of Latter-day Saints",
    role: "Program Intern",
    dates: "Dec 2023 – Dec 2024",
    summary:
      "I helped staff schedule events and prepare outreach materials. I also kept program records.",
  },
  {
    org: "The Church of Jesus Christ of Latter-day Saints",
    role: "Volunteer Missionary",
    dates: "2018 – 2020",
    summary: "I organized service projects and gave presentations.",
  },
];

export const education = {
  subject: "Communications studies",
  school: "Ensign College, Salt Lake City, UT",
};

export const software = [
  "Adobe Illustrator",
  "Photoshop",
  "Lightroom",
  "Canva",
  "Microsoft Excel",
  "Word",
  "PowerPoint",
  "Outlook",
  "Codex",
];

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  role: string;
  summary: string;
  cover: ProjectImage;
  story: { title: string; text: string };
  gallery?: ProjectImage[];
  links?: { label: string; url: string }[];
}

export const uniforms = [
  {
    src: "/designs/mountain-view-bruins-rugby-kit.webp",
    alt: "Maroon and gold rugby jersey with black shorts, front and back",
    caption: "Mountain View Bruins",
  },
  {
    src: "/designs/utah-mountain-rugby-kit.webp",
    alt: "Purple Utah Little Rugby kit with a sunset over the mountains",
    caption: "Utah Little Rugby",
  },
  {
    src: "/designs/westlake-barbarians-rugby-kit.webp",
    alt: "Black Westlake Barbarians uniform with a patterned jersey and shorts",
    caption: "Westlake Barbarians",
  },
  {
    src: "/designs/drift-volleyball-jersey-sleeves.webp",
    alt: "Coral Drift Volleyball jersey and matching arm sleeves",
    caption: "Drift Volleyball",
  },
];

// Ordered strongest → weakest (composition, color, technical quality).
export const photography = [
  { src: "/assets/child-pond.jpg", orientation: "landscape" },
  { src: "/assets/DSC01877.jpg", orientation: "landscape" },
  { src: "/assets/aquarium.jpg", orientation: "landscape" },
  { src: "/assets/golden-hour-profile.jpg", orientation: "landscape" },
  { src: "/assets/DSC01514.jpg", orientation: "portrait" },
  { src: "/assets/DSC01728.jpg", orientation: "landscape" },
  { src: "/assets/palm-walk.jpg", orientation: "landscape" },
  { src: "/assets/baby-carrier.jpg", orientation: "landscape" },
  { src: "/assets/DSC01125.jpg", orientation: "landscape" },
  { src: "/assets/DSC01329.jpg", orientation: "landscape" },
  { src: "/assets/DSC00849.jpg", orientation: "landscape" },
  { src: "/assets/DSC01660.jpg", orientation: "landscape" },
  { src: "/assets/DSC01813.jpg", orientation: "landscape" },
] as const;

export const projects: Project[] = [
  {
    slug: "makaia-sportswear",
    title: "Makaia Sportswear",
    category: "Uniform design",
    role: "Founder and designer",
    summary:
      "Uniform mockups for Mountain View rugby and other school and club teams.",
    cover: uniforms[0],
    story: {
      title: "Designing a rugby kit",
      text: "For Mountain View, I used wide gold stripes across the chest and sleeves. On the Utah Little Rugby jersey, the mountain outline wraps around the back, leaving room for the player’s number.",
    },
    gallery: uniforms,
    links: [
      { label: "About Makaia", url: "/business" },
      { label: "Visit Makaia Sportswear", url: "https://makaiasportswear.com" },
    ],
  },
  {
    slug: "utah-rugby-league",
    title: "Utah Rugby League",
    category: "Logo design",
    role: "Board member and design lead",
    summary: "I designed the league shield and three club badges.",
    cover: { src: "/assets/url-logo.png", alt: "Utah Rugby League shield" },
    story: {
      title: "Club badges",
      text: "A club badge has to fit on a jersey and still be easy to recognize in a small Instagram profile picture. I also use these marks on match announcements and in proposals for sponsors.",
    },
    gallery: [
      {
        src: "/assets/url-logo.png",
        alt: "Utah Rugby League shield",
        caption: "Utah Rugby League",
      },
      {
        src: "/assets/raiders-logo.png",
        alt: "Lehi Raiders badge",
        caption: "Lehi Raiders",
      },
      {
        src: "/assets/seagulls-logo.png",
        alt: "Riverton Seagulls badge",
        caption: "Riverton Seagulls",
      },
      {
        src: "/assets/broncos-logo.png",
        alt: "Broncos badge",
        caption: "Broncos",
      },
    ],
    links: [
      {
        label: "League Instagram",
        url: "https://www.instagram.com/utahrugbyleague/",
      },
      {
        label: "My work on social media",
        url: "/portfolio/social-media-campaigns",
      },
    ],
  },
  {
    slug: "social-media-campaigns",
    title: "Rugby on Instagram",
    category: "Social media",
    role: "Marketing and design lead",
    summary:
      "I plan posts and design graphics for Utah Rugby League and the Lehi Raiders.",
    cover: {
      src: "/assets/ig-lehiraiders.jpg",
      alt: "Lehi Raiders Instagram posts",
    },
    story: {
      title: "During the season",
      text: "I plan posts around the match schedule. I design graphics for upcoming games and player recruitment, then check Instagram’s reports to see which posts reached the most people.",
    },
    links: [
      {
        label: "@utahrugbyleague",
        url: "https://www.instagram.com/utahrugbyleague/",
      },
      { label: "@lehiraiders", url: "https://www.instagram.com/lehiraiders/" },
    ],
    gallery: [
      {
        src: "/assets/ig-utahrugbyleague.jpg",
        alt: "Utah Rugby League Instagram feed",
        caption: "Utah Rugby League",
      },
      {
        src: "/assets/ig-lehiraiders.jpg",
        alt: "Lehi Raiders Instagram feed",
        caption: "Lehi Raiders",
      },
      {
        src: "/assets/ig-dashboard.jpg",
        alt: "Instagram account activity over 30 days",
        caption: "Instagram activity",
      },
    ],
  },
  {
    slug: "photography",
    title: "Family and event photography",
    category: "Photography",
    role: "Photographer",
    summary:
      "The gallery includes a fire dance and family portraits at sunset.",
    cover: {
      src: "/photos/DSC03951-960.webp",
      alt: "A mother lifting her baby in the evening sun",
    },
    story: {
      title: "Autumn light",
      text: "I shot these portraits late in the day, with the sun behind the kids. You can see it catching the edges of their hair.",
    },
    links: [{ label: "See all my photographs", url: "/photography" }],
  },
];

export const contactReasons = [
  "Team uniforms or apparel",
  "Design or photography",
  "Software or AI project",
  "Job opportunity",
  "Partnership",
  "Something else",
];
