/**
 * Central portfolio data — built from Dharun Kumar's profile and resume (Dharun_Resume.pdf).
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Dharun Kumar',
  displayName: 'Dharun Kumar',
  firstName: 'DHARUN KUMAR',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A DHARUN KUMAR ORIGINAL',
  role: 'Full Stack Developer',
  tagline: ['Full Stack Developer', 'B.Tech IT', 'Java'],
  intro:
    'A B.Tech Information Technology student and Full Stack Developer focused on building practical web applications with HTML, CSS, JavaScript, React, Node.js, Python, Java, MongoDB, and Firebase.',
  objective:
    'To gain more knowledge and improve my technical skills and experience through your organization. Seeking to obtain an advanced position in a fast-paced environment where my technical expertise, teamwork, and problem-solving skills will be used to meet organizational goals.',
  location: 'Trichy, Tamil Nadu, India',
  email: 'kumardharun405@gmail.com',
  phone: '+91 8838694603',
  links: {
    linkedin: 'https://www.linkedin.com/in/dharun-kumar-4821ab287',
    github: 'https://github.com/Dharun1234-create',
  },
  resumePdf: '/assets/Dharun_Resume.pdf',
  resumeFilename: 'Dharun_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Dharun Kumar',
  },
  languages: ['Tamil (Native)', 'English (Professional Proficiency)'],
};

export const education: {
  school: string;
  place: string;
  degree: string;
  period: string;
  score?: string;
}[] = [
  {
    school: 'K. Ramakrishnan College of Engineering',
    place: 'Trichy',
    degree: 'B.Tech Information Technology',
    period: '2023 – 2027',
  },
  {
    school: 'S.S.K Polytechnic College',
    place: 'Trichy',
    degree: 'Diploma — Electrical and Electronics Engineering',
    period: '2019 – 2022',
  },
];

export const experience = [
  {
    company: 'Hyundai Motor India',
    role: 'Assembly Shop Technician',
    place: 'India',
    period: '2 Years',
    points: [
      'Executed vehicle assembly operations, maintained quality standards, collaborated in fast-paced teams, and contributed to process improvements.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year?: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics?: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  /** Optional live deployment URL and button label. */
  liveUrl?: string;
  liveLabel?: string;
  palette: Palette;
  motif: 'build' | 'records' | 'creator';
};

export const projects: Project[] = [
  {
    id: 'smartbuild-estimator',
    title: 'SmartBuild Estimator',
    genre: 'Web Development',
    logline: 'A smart construction budget estimation platform that helps users estimate construction costs, explore material options and connect with builders.',
    stack: [],
    build: [
      'A smart construction budget estimation platform that helps users estimate construction costs, explore material options and connect with builders.',
    ],
    features: [
      'Construction cost estimation',
      'Material options exploration',
      'Connects users with builders',
    ],
    liveUrl: 'https://smart-build-v3.vercel.app',
    liveLabel: 'View Live Website',
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'build',
  },
  {
    id: 'mango-j-youtube-creator-website',
    title: 'Mango J – YouTube Creator Website',
    genre: 'Client Website Development',
    logline: 'A professional website for a YouTube creator, showcasing channel content, creator information and social media presence.',
    stack: [],
    build: [
      'A professional website for a YouTube creator, showcasing channel content, creator information and social media presence.',
    ],
    features: [
      'YouTube channel content showcase',
      'Creator profile and information',
      'Social media presence',
    ],
    liveUrl: 'https://www.mangoj13.com/',
    liveLabel: 'Visit Live Website',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'creator',
  },
  {
    id: 'crime-record-management-system',
    title: 'Crime Record Management System',
    genre: 'Java • CRUD • Records',
    logline: 'A Java-based application to manage crime records using CRUD operations. Includes a read-only "Explore Live Demo" with 8 fictional sample FIR records (first load may take ~30–60s due to Render free tier cold start).',
    stack: ['Java', 'CRUD Operations'],
    build: [
      'Developed a Java-based application to manage crime records using CRUD operations, enabling efficient record storage, retrieval, modification, and deletion.',
      'Includes a read-only "Explore Live Demo" with 8 fictional sample FIR records. First load may take about 30–60s due to Render free tier cold start.',
    ],
    features: [
      'Record storage and retrieval',
      'Record modification and deletion',
      'CRUD operations built with Java',
      'Read-only "Explore Live Demo" with 8 fictional sample FIR records',
    ],
    github: 'https://github.com/Dharun1234-create/crime',
    liveUrl: 'https://crime-coral.vercel.app',
    liveLabel: 'Visit Live Website',
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'records',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [];

export type Certification = { issuer: string; name: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'Microsoft', name: 'Microsoft Azure Fundamentals (AZ-900)' },
  { issuer: 'MongoDB', name: 'MongoDB Basics' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces & the web platform',
    skills: [
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'React', mono: 'Re' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Languages',
    subtitle: 'Server-side & core programming',
    skills: [
      { name: 'Node.js', mono: 'No' },
      { name: 'Python', mono: 'Py' },
      { name: 'Java', mono: 'Jv' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Cloud',
    subtitle: 'Data storage & platform services',
    skills: [
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'Firebase', mono: 'Fb' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control, analytics & deployment',
    skills: [
      { name: 'Git', mono: 'Gt' },
      { name: 'GitHub', mono: 'Gh' },
      { name: 'Power BI', mono: 'Pb' },
      { name: 'Vercel', mono: 'Vc' },
    ],
  },
  {
    id: 'concepts',
    title: 'Concepts',
    subtitle: 'Core engineering foundations',
    skills: [
      { name: 'Database Management System', mono: 'Db' },
      { name: 'OOPS', mono: 'Oo' },
      { name: 'Software Engineering', mono: 'Se' },
    ],
  },
  {
    id: 'soft',
    title: 'Soft Skills',
    subtitle: 'How I work with teams',
    skills: [
      { name: 'Time Management', mono: 'Tm' },
      { name: 'Adaptability', mono: 'Ad' },
      { name: 'Quick Learning', mono: 'Ql' },
      { name: 'Work Ethic', mono: 'We' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or profile.
 */
export const skillEvidence: Record<string, string[]> = {
  Java: ['Crime Record Management System'],
  MongoDB: ['MongoDB Basics certification'],
  Git: ['Version control workflow'],
  GitHub: ['github.com/Dharun1234-create'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: '2019 – 2022',
    synopsis: 'Diploma in Electrical and Electronics Engineering at S.S.K Polytechnic College, Trichy.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Diploma',
        description: 'Completed a Diploma in Electrical and Electronics Engineering at S.S.K Polytechnic College, Trichy.',
        tags: ['Diploma', 'EEE', 'Trichy'],
        runtime: '2019 – 2022',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Industry Experience',
    period: '2 Years',
    synopsis: 'Hands-on experience as an Assembly Shop Technician at Hyundai Motor India.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'Hyundai Motor India',
        description: 'Executed vehicle assembly operations, maintained quality standards, collaborated in fast-paced teams, and contributed to process improvements.',
        tags: ['Assembly Shop Technician', 'Quality Standards', 'Teamwork'],
        runtime: '2 Years',
        palette: ocean,
      },
    ],
  },
  {
    number: 3,
    title: 'Enter: IT',
    period: '2023 – 2027',
    synopsis: 'B.Tech in Information Technology at K. Ramakrishnan College of Engineering, Trichy.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'B.Tech IT',
        description: 'Pursuing a Bachelor of Technology in Information Technology at K. Ramakrishnan College of Engineering, Trichy.',
        tags: ['B.Tech', 'Information Technology', 'Trichy'],
        runtime: '2023 – 2027',
        palette: violet,
      },
    ],
  },
  {
    number: 4,
    title: 'Projects & Credentials',
    period: 'Featured Work',
    synopsis: 'Three featured projects and foundational certifications in cloud and databases.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'SmartBuild Estimator',
        description: 'A smart construction budget estimation platform that helps users estimate construction costs, explore material options and connect with builders.',
        tags: ['Web Development'],
        runtime: 'Live Website',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'Mango J – YouTube Creator Website',
        description: 'A professional website for a YouTube creator, showcasing channel content, creator information and social media presence.',
        tags: ['Client Website Development'],
        runtime: 'Live Website',
        palette: ocean,
      },
      {
        code: 'S04 E03',
        title: 'Crime Record System',
        description: 'A Java-based application to manage crime records using CRUD operations, enabling efficient record storage, retrieval, modification, and deletion.',
        tags: ['Java', 'CRUD'],
        runtime: 'Project',
        palette: amber,
      },
      {
        code: 'S04 E04',
        title: 'Certifications',
        description: 'Earned Microsoft Azure Fundamentals (AZ-900) and MongoDB Basics certifications.',
        tags: ['Azure AZ-900', 'MongoDB Basics'],
        runtime: '2 Credentials',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Role', title: 'Full Stack Developer', detail: 'Web development & programming fundamentals', palette: crimson },
  { label: 'Project', title: 'SmartBuild Estimator', detail: 'Web Development • Live website', palette: amber },
  { label: 'Project', title: 'Mango J Website', detail: 'Client Website Development • Live site', palette: ocean },
  { label: 'Project', title: 'Crime Record System', detail: 'Java-based CRUD application', palette: violet },
  { label: 'Education', title: 'B.Tech IT', detail: 'K. Ramakrishnan College of Engineering', palette: jade },
  { label: 'Diploma', title: 'EEE', detail: 'S.S.K Polytechnic College', palette: amber },
  { label: 'Experience', title: 'Hyundai Motor India', detail: 'Assembly Shop Technician · 2 Years', palette: crimson },
  { label: 'Certification', title: 'Azure AZ-900', detail: 'Microsoft Azure Fundamentals', palette: ocean },
  { label: 'Certification', title: 'MongoDB Basics', detail: 'Database fundamentals', palette: jade },
  { label: 'Languages', title: 'Tamil & English', detail: 'Native & Professional Proficiency', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · IT',
    lines: ['K. Ramakrishnan College of Engineering, Trichy', '2023 – 2027 · Diploma in EEE (2019 – 2022)'],
  },
  {
    kicker: 'Skills',
    title: 'Full Stack.',
    lines: ['HTML, CSS, JavaScript, React · Node.js, Python, Java', 'MongoDB, Firebase · Git, GitHub, Power BI, Vercel'],
    chips: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python', 'Java', 'MongoDB', 'Firebase'],
  },
  {
    kicker: 'Experience',
    title: 'Hyundai Motor India',
    lines: ['Assembly Shop Technician · 2 Years', 'Vehicle assembly, quality standards, teamwork & process improvements'],
  },
  {
    kicker: 'Projects',
    title: 'Three Originals',
    lines: ['SmartBuild Estimator — construction budget & builder platform', 'Mango J – YouTube Creator Website — client website', 'Crime Record Management System — Java CRUD application'],
  },
  {
    kicker: 'Certified',
    title: '2 Certifications',
    lines: ['Microsoft Azure Fundamentals (AZ-900)', 'MongoDB Basics'],
  },
  {
    kicker: 'Languages',
    title: 'Trichy, India',
    lines: ['Tamil (Native) · English (Professional Proficiency)'],
  },
];

export type ProfileId = 'dharun' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'dharun',
    name: 'Dharun Kumar',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, certifications & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & experience', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: `Top ${topPicks.length} from the resume`, palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Certifications', card: 'Certifications', meta: `${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
