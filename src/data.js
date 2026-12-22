/* ==================================================================
   data.js — every piece of content on the site lives here.
   Edit this file; the components never need to change.
   ================================================================== */

export const PROFILE = {
  first: "Anwita",
  last: "Bhandari",
  fullName: "Anwita Bhandari",
  tagline: "Curious by Nature. Creative by Expression.",
  location: "Mumbai, India",
  email: "",
  phone: "",
  bio: [
    "I'm a Grade 10 student at EuroSchool, Mumbai, Class of 2028, with an interest in exploring diverse subjects and discovering connections between fields. My academic interests span Mathematics, Physics, Chemistry, Biology, History and Geography, which lets me approach ideas from both scientific and humanities perspectives.",
    "Beyond the classroom, I express myself through music, dance and writing. Learning the piano and cello has taught me the importance of consistency, discipline and collaboration, while Kathak and contemporary dance let me explore creativity through movement and performance.",
    "I'm also drawn to discussions around society, governance and the way ideas are communicated. Model United Nations, legal argumentation and interdisciplinary STEM writing have encouraged me to think critically, consider different perspectives and communicate effectively.",
  ],
  socials: {
    github: "",
    scholar: "",
    linkedin: "",
    codeforces: "",
    fide: "",
    imo: "",
    wespa: "",
    twitter: "",
  },
  cv: "",
  photo: "",
  aboutPhoto: "",
};

export const NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  {
    label: "Experience",
    children: [
      { label: "FeaturedActivities", to: "/work" },
      { label: "My Projects", to: "/projects" },
      { label: "Areas of Interest", to: "/publications" },
    ],
  },

  { label: "Achievements", to: "/awards" },
  { label: "Community Engagement", to: "/volunteering" },

  { label: "Beyond Academics", to: "/sports" },
];

/* ---- Activities (renders as "Work Experience" cards) ---- */

export const EXPERIENCE = [
  {
    slug: "music-piano-cello",
    role: "Pianist & Cellist",
    org: "Music",
    logo: "",
    location: "",
    dates: "2017 – Present",
    meta: "2017 – Present",
    badge: "Music",
    desc: "Learning two instruments, exploring different musical styles, building technical skill and taking part in collaborative performances.",
    bullets: [
      "Piano: Intermediate, ABRSM Grade 3; SOI Piano Concerts",
      "Cello: Intermediate–Advanced, ABRSM Grade 2; SOI Academy Concerts and a music video",
      "Performed with the School Band and in Battle of the Bands on both instruments",
    ],
    tags: ["Piano", "Cello", "Performance"],
    featured: true,
  },
  {
    slug: "kathak",
    role: "Kathak Dancer",
    org: "Kathak",
    logo: "",
    location: "",
    dates: "2014 – Present",
    meta: "2014 – Present",
    badge: "Intermediate",
    desc: "A long-running journey in Kathak, exploring creativity through movement and performance.",
    bullets: [
      "Gandharva",
      "Bharti Vidyapeeth",
      "Cascade",
      "Music video performance",
    ],
    tags: ["Kathak", "Dance", "Performing Arts"],
    featured: true,
  },
  {
    slug: "model-united-nations",
    role: "Delegate",
    org: "Model United Nations",
    logo: "",
    location: "",
    dates: "2019 – Present",
    meta: "2019 – Present",
    badge: "Intermediate",
    desc: "Exposure to diplomatic discussions, structured debates, research and collaborative decision-making.",
    bullets: [
      "Participated in SMUN and ESAMUN",
    ],
    tags: ["Model UN", "Debate", "Public Speaking"],
    featured: true,
  },
  {
    slug: "shiamak",
    role: "Dancer",
    org: "Shiamak",
    logo: "",
    location: "",
    dates: "2023 – Present",
    meta: "2023 – Present",
    badge: "Intermediate",
    desc: "Dance training and performance with Shiamak, building stage presence and collaborative choreography.",
    bullets: [
      "IBM Show",
      "Bhoomi Namaskar music video",
    ],
    tags: ["Contemporary Dance", "Stage Performance"],
    featured: true,
  },
];

/* ---- Projects & creative work (renders as "Projects") ---- */

export const PROJECTS = [
  {
    name: "Bhoomi Namaskar Music Video",
    org: "Performance & Community Engagement",
    meta: "2024",
    desc: "Took part in the Bhoomi Namaskar music video, contributing through performance and creative expression.",
    tags: ["Performance", "Community Engagement", "Music Video"],
    featured: true,
  },
  {
    name: "IBM Show",
    org: "Shiamak",
    meta: "Dance performance",
    desc: "Performed in a dance show through Shiamak, gaining experience in stage presentation and collaborative choreography.",
    tags: ["Dance", "Choreography", "Stage"],
    featured: true,
  },
  {
    name: "Short Story Writing",
    org: "Scholastic",
    meta: "2023",
    desc: "Explored storytelling through short-story writing, developing creative expression and written communication.",
    tags: ["Creative Writing", "Storytelling"],
    featured: true,
  },
  {
    name: "History Fair",
    org: "Academic Exploration",
    meta: "Historical research",
    desc: "Participated in a History Fair, exploring historical themes through research-based learning.",
    tags: ["History", "Research"],
    featured: true,
  },
];

/* ---- Achievements & academic exploration ---- */

export const AWARDS = [
  {
    icon: "",
    title: "Interdisciplinary STEM Essay Writing Foundation",
    meta: "Johns Hopkins University",
    detail: "Explored interdisciplinary approaches to STEM writing, developing and communicating scientific ideas through structured writing.",
    link: "",
    featured: true,
  },
  {
    icon: "",
    title: "Making the Case: Effective Legal Arguments",
    meta: "Johns Hopkins University",
    detail: "Explored the fundamentals of legal reasoning, constructing arguments and using evidence to support different perspectives.",
    link: "",
    featured: true,
  },
  {
    icon: "",
    title: "International Mathematics Olympiad (IMO)",
    meta: "Participant · Mathematics",
    detail: "Participated in the International Mathematics Olympiad.",
    link: "",
    featured: true,
  },
  {
    icon: "",
    title: "International English Olympiad (IEO)",
    meta: "Participant · English",
    detail: "Participated in the International English Olympiad.",
    link: "",
    featured: true,
  },
  {
    icon: "",
    title: "International General Knowledge Olympiad (IGKO)",
    meta: "Participant · General Knowledge",
    detail: "Participated in the International General Knowledge Olympiad.",
    link: "",
    featured: false,
  },
  {
    icon: "",
    title: "International Computer Science Olympiad (ICSO)",
    meta: "Participant · Computer Science",
    detail: "Participated in the International Computer Science Olympiad.",
    link: "",
    featured: false,
  },
];

/* ---- Areas of interest ---- */

export const ARTICLES = [
  {
    title: "Science & Mathematics",
    outlet: "Mathematics, the sciences and interdisciplinary learning",
    link: "",
  },
  {
    title: "History, Law & Global Affairs",
    outlet: "Society, governance, legal reasoning and international discussion",
    link: "",
  },
  {
    title: "Music & Performing Arts",
    outlet: "Piano, cello, Kathak and contemporary dance",
    link: "",
  },
  {
    title: "Creative Writing & Storytelling",
    outlet: "Short stories and written expression",
    link: "",
  },
  {
    title: "Debate & Public Speaking",
    outlet: "Model United Nations and structured argument",
    link: "",
  },
];

/* ---- Community engagement ---- */

export const VOLUNTEER = {
  stats: [
    { value: "7+", label: "Years in Model UN" },
    { value: "12+", label: "Years of Kathak" },
    { value: "9+", label: "Years of Music" },
  ],
  orgs: [
    {
      name: "Gandhi Ashram School",
      role: "Community Engagement · 2024",
      desc: "Associated with community-oriented performance initiatives, exploring how music and creative expression can contribute to meaningful engagement.",
    },
  ],
};

/* ---- Beyond academics (renders on the /sports route) ---- */

export const SPORTS = [
  {
    icon: "",
    name: "Cricket",
    desc: "Beginner, playing since 2022, with participation in school tournaments.",
  },
  {
    icon: "",
    name: "Badminton",
    desc: "Beginner, playing since 2017, with participation in school tournaments.",
  },
];

/* ---- Skills ---- */

export const SKILLS = [
  {
    group: "Core Competencies",
    items: ["Critical Thinking", "Communication", "Collaboration", "Discipline", "Problem-Solving", "Analysis"],
  },
  {
    group: "Academic Interests",
    items: ["Mathematics", "Physics", "Chemistry", "Biology", "History", "Geography"],
  },
  {
    group: "Creative & Performing Arts",
    items: ["Piano", "Cello", "Kathak", "Contemporary Dance", "Creative Writing"],
  },
];

/* ---- Education (additional export — needs a component if you want to render it) ---- */

export const EDUCATION = [
  {
    school: "EuroSchool, Mumbai",
    location: "Mumbai, India",
    level: "Grade 10",
    dates: "Class of 2028",
    gpa: "",
    coursework: [],
  },
];

export const TEST_SCORES = [
  {
    exam: "ABRSM — Music",
    date: "",
    breakdown: [
      { label: "Piano", value: "Grade 3" },
      { label: "Cello", value: "Grade 2" },
    ],
  },
];

export const FOOTER_NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Featured Activities", to: "/work" },
  { label: "My Projects", to: "/projects" },
  { label: "Areas of Interest", to: "/publications" },
  { label: "Achievements", to: "/awards" },
  { label: "Community Engagement", to: "/volunteering" },
  { label: "Beyond Academics", to: "/sports" },
];

export const FOOTER_PROFILES = [];
