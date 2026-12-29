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

export const makaiaFounded = "May 2026";

export const shortBio =
  "Sam Laulusa owns Makaia Sportswear, where he designs and supplies uniforms for schools and clubs. He lives in Stafford, Virginia, and leads marketing and design for Utah Rugby League as a member of its board.";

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
    role: "Founder and Owner",
    dates: `${makaiaFounded} – present`,
    summary:
      "I design and supply uniforms for schools and clubs, working with coaches to develop each team’s look. I built Makaia’s online stores so families can order gear directly.",
    detail:
      "I also built a private customer tracker with the help of Codex. It lets me follow conversations with several people at the same club and plan when to check back.",
    project: { path: "/portfolio/makaia-sportswear", label: "Uniform designs" },
  },
  {
    org: "Utah Rugby League",
    role: "Board Member, Marketing and Design Lead",
    dates: "2026 – present",
    summary:
      "I lead design and marketing for the league and manage social media for both the league and the Lehi Raiders. I designed the league shield and three club badges.",
    detail:
      "I photograph league events and plan social media coverage around the match schedule. My work also includes player recruitment campaigns and presentations for potential sponsors.",
    project: {
      path: "/portfolio/utah-rugby-league",
      label: "League and club logos",
    },
  },
  {
    org: "Community Solutions & Sales (An Associa Company)",
    role: "Community Association Manager",
    dates: "Dec 2025 – Oct 2026",
    location: "Draper, UT",
    summary:
      "I managed about ten homeowners’ and condominium associations in Utah, preparing budgets and leading board meetings. I coordinated repairs with contractors and kept residents informed.",
    detail:
      "For larger projects, I gathered bids for the board to review and managed the contracts once the board chose a contractor. I also handled insurance and compliance questions.",
  },
  {
    org: "AWC",
    role: "Paralegal",
    dates: "Dec 2024 – Dec 2025",
    summary:
      "I prepared legal documents and tracked case deadlines for attorneys. I kept confidential records up to date and communicated with clients about their cases.",
    detail:
      "My work included case research and correspondence with outside agencies.",
  },
  {
    org: "Seminaries and Institutes of Religion, The Church of Jesus Christ of Latter-day Saints",
    role: "Program Intern",
    dates: "Dec 2023 – Dec 2024",
    summary:
      "I worked with staff to organize events for students and community members. I prepared outreach materials and maintained program records.",
  },
  {
    org: "The Church of Jesus Christ of Latter-day Saints",
    role: "Volunteer Missionary",
    dates: "2018 – 2020",
    summary:
      "I organized community service projects and gave presentations to people from a range of backgrounds.",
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
    role: "Founder and owner",
    summary:
      "I design and supply uniforms for schools and clubs. These mockups show how I adapt each team’s colors and crest for rugby and volleyball.",
    cover: uniforms[0],
    story: {
      title: "Two takes on a rugby jersey",
      text: "I gave Mountain View a traditional rugby look with broad gold stripes across the chest and sleeves. For Utah Little Rugby, I used the landscape as the pattern. The peaks continue around the back, with a gold outline separating the player’s number from the mountains.",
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
    summary:
      "I designed the league shield and three club badges. I use them in match announcements and in presentations to potential sponsors.",
    cover: {
      src: "/assets/url-logo.png",
      alt: "Utah Rugby League shield with a Utah outline above stars and stripes",
    },
    story: {
      title: "A closer look at the badges",
      text: "The notch in the top right of the shield follows Utah’s state line. For the Broncos, I worked a mountain ridge into the horse’s mane. The Lehi Raiders mascot has a pink beard and a horned helmet you can spot even in a small profile picture.",
    },
    gallery: [
      {
        src: "/assets/url-logo.png",
        alt: "Utah Rugby League shield with stars and stripes under the league initials",
        caption: "Utah Rugby League",
      },
      {
        src: "/assets/raiders-logo.png",
        alt: "Lehi Raiders mascot with a pink beard and a horned helmet",
        caption: "Lehi Raiders",
      },
      {
        src: "/assets/seagulls-logo.png",
        alt: "Riverton Seagulls badge",
        caption: "Riverton Seagulls",
      },
      {
        src: "/assets/broncos-logo.png",
        alt: "Gold Broncos horse with a mountain ridge for a mane",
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
      "I run the Instagram accounts for Utah Rugby League and the Lehi Raiders. The league covers the wider competition, while the Raiders account speaks directly to local players and fans.",
    cover: {
      src: "/assets/ig-lehiraiders.jpg",
      alt: "Lehi Raiders Instagram posts",
    },
    story: {
      title: "During the season",
      text: "I use the match schedule to plan announcements and design graphics for upcoming games. Between matches I work on recruiting new players and check Instagram’s reports to see which posts reached the most people.",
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
      "I often take my camera along on family outings. For this autumn series, I photographed the kids with the late afternoon sun behind them.",
    cover: {
      src: "/photos/DSC03951-960.webp",
      alt: "A mother lifting her baby in the evening sun",
    },
    story: {
      title: "Autumn light",
      text: "In the first portrait, the sun sits in the space between a mother and her baby. In the next, that same warm light just catches the curls of a child turning back toward me.",
    },
    links: [{ label: "See all my photographs", url: "/photography" }],
  },
];

export const contactReasons = [
  "Team uniforms or apparel",
  "Design or photography",
  "Technology project",
  "Job opportunity",
  "Partnership",
  "Something else",
];
