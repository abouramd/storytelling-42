export type Source = { label: string; url: string };

export const sources = {
  report: {
    label: "42 Annual Report 2025",
    url: "https://www.42network.org/wp-content/uploads/2026/12/EN-2025-Annual-Report.pdf",
  },
  directory: {
    label: "42 Network campus directory",
    url: "https://www.42network.org/campus-map/",
  },
  home: { label: "42 Network", url: "https://www.42network.org/" },
  method: {
    label: "42 Paris, the 42 method",
    url: "https://42.fr/en/what-is-42/the-42-method/",
  },
  learning: {
    label: "42 Paris, innovative learning",
    url: "https://42.fr/en/the-program/innovative-learning/",
  },
  piscine: { label: "42 Berlin, the Piscine", url: "https://www.42berlin.de/the-piscine" },
  curriculum: {
    label: "42 Berlin, the curriculum",
    url: "https://www.42berlin.de/the-curriculum-at-42-berlin-coding-school",
  },
  history: {
    label: "42 Berlin, 42 Network history",
    url: "https://www.42berlin.de/stories/42-network-history-why-is-it-called-42",
  },
  wikipedia: {
    label: "Wikipedia, 42 (school)",
    url: "https://en.wikipedia.org/wiki/42_(school)",
  },
} satisfies Record<string, Source>;

export type SourceId = keyof typeof sources;

/* Metrics */

export type Stat = { value: number; suffix?: string; label: string };

export const stats: Stat[] = [
  { value: 1.1, suffix: "M+", label: "registrations since 2013" },
  { value: 62000, label: "people trained" },
  { value: 27000, label: "active students in 2025" },
  { value: 50, suffix: "+", label: "campuses in 30 countries" },
];

export const piscine2025 = { candidates: 22866, passRate: 37 };

// The source gives no 2022 rank.
export const wuri = [
  { year: 2020, rank: 17 },
  { year: 2021, rank: 10 },
  { year: 2023, rank: 6 },
  { year: 2024, rank: 6 },
  { year: 2025, rank: 3 },
  { year: 2026, rank: 3 },
];

/* Quotes, verbatim */

export type Quote = { text: string; name: string; role: string; source: SourceId };

export const manifesto: Quote = {
  text: "The 42 model is built on one conviction: talent can come from anywhere, regardless of background, diploma, or means. Because 42 is not a coding school. It\u2019s a school where you learn to face the unknown.",
  name: "Sophie Viger",
  role: "CEO of 42",
  source: "report",
};

export const studentQuote: Quote = {
  text: "I realized the problem wasn\u2019t me, it was simply a matter of method.",
  name: "Margherita Dallolio",
  role: "Student, 42 Firenze",
  source: "report",
};

/* History */

export type Milestone = { year: number; when: string; title: string; body: string };

export const timeline: Milestone[] = [
  {
    year: 2013,
    when: "March to November 2013",
    title: "Paris, 900 students",
    body: "Xavier Niel announces the school on 26 March with Nicolas Sadirac, Kwame Yamgnane and Florian Bucher, and commits \u20ac70 million. The first Piscine runs that summer. About 900 students start in November.",
  },
  {
    year: 2016,
    when: "May 2016",
    title: "A first try abroad",
    body: "42 announces a campus in Fremont, California, with $100 million behind it. It is the first attempt to copy the Paris model in another country. It closes in 2020.",
  },
  {
    year: 2018,
    when: "2018",
    title: "Partners take the model",
    body: "Codam opens in Amsterdam and 1337 opens in Khouribga, Morocco. They keep their own names and run on the 42 method.",
  },
  {
    year: 2019,
    when: "June 2019",
    title: "The 42 Network launches",
    body: "Twenty partner campuses in 14 countries join under one curriculum. A company, a foundation or a government pays for each one.",
  },
  {
    year: 2020,
    when: "2020",
    title: "33 campuses, 22 countries",
    body: "Tokyo, Seoul, S\u00e3o Paulo, Lisbon, Yerevan and Kuala Lumpur are among the openings. The WURI ranking of innovative universities puts 42 at 17th.",
  },
  {
    year: 2025,
    when: "2025",
    title: "A new home and a new core",
    body: "42 Paris moves into 9,000 m\u00b2 with 1,400 workstations. WURI ranks 42 third in the world. That winter the Common Core is rebuilt, with Python and AI beside C.",
  },
  {
    year: 2026,
    when: "2026",
    title: "Third again",
    body: "Wels and Z\u00fcrich open. 42 holds third place in WURI, behind Minerva University and Arizona State University.",
  },
];

/* Pedagogy */

export type PillarId = "peers" | "hours" | "tuition" | "levels" | "failure" | "door";
export type Pillar = { id: PillarId; title: string; body: string };

export const pillars: Pillar[] = [
  {
    id: "peers",
    title: "Students grade students",
    body: "You sit down with someone who may be ahead of you or behind you, open the code and defend it. They mark it against a scale written by the staff. Then you do the same for someone else.",
  },
  {
    id: "hours",
    title: "The doors never close",
    body: "Campuses are open 24 hours a day, all year. There is no timetable.",
  },
  {
    id: "tuition",
    title: "Tuition",
    body: "Before, during and after. Partners and sponsors fund the campuses.",
  },
  {
    id: "levels",
    title: "Levels replace grades",
    body: "Projects earn experience points. Level 10 opens the Advanced Curriculum. Level 21 is the top, and some go past it.",
  },
  {
    id: "failure",
    title: "\u201cAt 42, failing is not the end. It is AN end.\u201d",
    body: "A failed project can be tried again until it passes.",
  },
  {
    id: "door",
    title: "had never written code",
    body: "That is the share of alumni who started from zero. One student in three arrives without a degree.",
  },
];

export const LEVELS = { advancedFrom: 10, top: 21 };

/* Piscine */

export type DayKind = "module" | "exam" | "rush" | "review" | "final";
export type PiscineDay = { day: number; weekday: string; kind: DayKind };

const WEEK: [string, DayKind][] = [
  ["Monday", "module"],
  ["Tuesday", "review"],
  ["Wednesday", "module"],
  ["Thursday", "module"],
  ["Friday", "exam"],
  ["Saturday", "rush"],
  ["Sunday", "rush"],
];

export const PISCINE_LENGTH = 26;

export const piscineDays: PiscineDay[] = Array.from({ length: PISCINE_LENGTH }, (_, i) => {
  const [weekday, kind] = WEEK[i % 7];
  // No rush precedes the first Tuesday, so there is nothing to defend yet.
  if (i === 1) return { day: 2, weekday, kind: "module" };
  if (i === PISCINE_LENGTH - 1) return { day: 26, weekday, kind: "final" };
  return { day: i + 1, weekday, kind };
});

export const dayKinds: Record<DayKind, { label: string; title: string; body: string }> = {
  module: {
    label: "Module",
    title: "Shell first, then C",
    body: "A set of short exercises on one concept. You read, try, break things and ask the person beside you. Two other candidates go through your code, and a program checks that it runs.",
  },
  review: {
    label: "Rush review",
    title: "Explain what you built",
    body: "Modules carry on. The weekend team also sits down with staff or advanced students and explains what it built and why.",
  },
  exam: {
    label: "Exam",
    title: "Four hours, alone",
    body: "14:00 to 18:00 at a campus machine, with no internet, phone or help. Pass an exercise and a harder one follows.",
  },
  rush: {
    label: "Rush",
    title: "A weekend with strangers",
    body: "A mandatory group project, larger than anything from the week. Teams are drawn at random.",
  },
  final: {
    label: "Final exam",
    title: "Eight hours, and it counts most",
    body: "The fourth exam closes the Piscine. It goes further than the others and weighs more than any of them.",
  },
};

/* Common Core */

export type ModuleId = "c" | "admin" | "algo" | "oop" | "systems" | "web" | "ai";
export type CoreModule = {
  id: ModuleId;
  name: string;
  projects: number;
  skills: number;
  body: string;
};

export const modules: CoreModule[] = [
  { id: "c", name: "Programming fundamentals", projects: 3, skills: 12, body: "C, memory, pointers and file input, starting with tools you build yourself." },
  { id: "algo", name: "Algorithmics", projects: 2, skills: 14, body: "Sorting, complexity and graph traversal under tight resource limits." },
  { id: "oop", name: "Object-oriented programming", projects: 13, skills: 49, body: "Python classes, inheritance and data handling, across 13 projects." },
  { id: "admin", name: "System administration", projects: 3, skills: 22, body: "Virtual machines, networking and containers." },
  { id: "systems", name: "System and network programming", projects: 2, skills: 12, body: "Threads, scheduling, synchronisation and protocol design." },
  { id: "ai", name: "Artificial intelligence", projects: 3, skills: 21, body: "Large language models, retrieval and autonomous agents." },
  { id: "web", name: "Web", projects: 1, skills: 14, body: "One full-stack application, modelled, built and deployed." },
];

export type Project = { id: string; name: string; module: ModuleId; ring: number; angle: number; body: string };

// `ring` follows 42 Berlin's published graph. `angle` keeps each module on its own spoke.
export const projects: Project[] = [
  { id: "libft", name: "Libft", module: "c", ring: 0, angle: 0, body: "Your own C standard library." },
  { id: "printf", name: "ft_printf", module: "c", ring: 1, angle: 235, body: "printf, rewritten." },
  { id: "gnl", name: "get_next_line", module: "c", ring: 1, angle: 125, body: "Read a file one line at a time." },
  { id: "push_swap", name: "push_swap", module: "algo", ring: 1, angle: 0, body: "Sort numbers with two stacks and few moves." },
  { id: "python", name: "Piscine Python", module: "oop", ring: 2, angle: 40, body: "Eleven short projects in Python." },
  { id: "maze", name: "A-Maze-ing", module: "oop", ring: 2, angle: 88, body: "Generate and solve mazes." },
  { id: "maybe", name: "Call Me Maybe", module: "ai", ring: 2, angle: 138, body: "Get a language model to call functions." },
  { id: "b2br", name: "Born2beroot", module: "admin", ring: 2, angle: 200, body: "Set up and lock down a virtual machine." },
  { id: "codexion", name: "Codexion", module: "systems", ring: 2, angle: 262, body: "Threads, mutexes and avoiding deadlock." },
  { id: "flyin", name: "Fly-in", module: "algo", ring: 2, angle: 338, body: "Route a fleet of simulated drones." },
  { id: "pacman", name: "Pac-Man", module: "oop", ring: 3, angle: 62, body: "The arcade game, in Python." },
  { id: "rag", name: "RAG against the machine", module: "ai", ring: 3, angle: 112, body: "Answer questions from retrieved documents." },
  { id: "smith", name: "Agent Smith", module: "ai", ring: 3, angle: 162, body: "An autonomous agent." },
  { id: "net", name: "NetPractice", module: "admin", ring: 3, angle: 194, body: "Fix broken network configurations." },
  { id: "inception", name: "Inception", module: "admin", ring: 3, angle: 228, body: "A small infrastructure in Docker." },
  { id: "answer", name: "The Answer Protocol", module: "systems", ring: 3, angle: 272, body: "Design a network protocol." },
  { id: "trans", name: "ft_transcendence", module: "web", ring: 4, angle: 315, body: "The final project: a full web application." },
];

export const specialisations = [
  { name: "AI & Data", angle: 20 },
  { name: "Cybersecurity", angle: 92 },
  { name: "Web & Mobile", angle: 164 },
  { name: "Systems", angle: 236 },
  { name: "Automotive", angle: 290 },
];

export type GraphStep = { title: string; body: string };

export const graphSteps: GraphStep[] = [
  { title: "Everyone starts with Libft", body: "The first project is a C library. You write the basic functions yourself before you are allowed to lean on them." },
  { title: "C, then the first algorithm", body: "Three projects finish the fundamentals and set the first optimisation problem." },
  { title: "Python, systems and a first model", body: "The core fans out. Object-oriented Python, threads, a hardened server and a language model all sit on this ring." },
  { title: "Networks, containers, agents", body: "Projects get larger. Two of the six here are about AI, which joined the core in the winter of 2025/26." },
  { title: "ft_transcendence closes the core", body: "One full web application. With it done you reach level 10 and the Advanced Curriculum. The whole core takes 6 to 24 months." },
  { title: "Then you pick a direction", body: "A paid placement of four to six months comes first. Specialising after that can take several more years." },
];

export const coreTotals = { modules: 7, projects: 27, skills: "137+" };

/* Campuses */

export type Region = "Europe" | "Asia" | "Africa" | "Americas";

export type Campus = {
  id: string;
  name: string;
  city: string;
  country: string;
  region: Region;
  /** null when no source confirms an opening year. */
  year: number | null;
  lat: number;
  lon: number;
  url: string;
  note?: string;
};

// Listing, regions and coordinates: 42network.org. Years: Wikipedia's campus table.
// 42 Quebec is left out: it closed in January 2025.
// Abu Dhabi, Gyeongsan, London, Seoul and Nablus link to their network page
// because their own site is missing, unreachable or redirects there.
export const campuses: Campus[] = [
  { id: "42-paris", name: "42 Paris", city: "Paris", country: "France", region: "Europe", year: 2013, lat: 48.9, lon: 2.32, url: "https://42.fr/en/homepage/" },
  { id: "42-lyon", name: "42 Lyon", city: "Lyon", country: "France", region: "Europe", year: 2017, lat: 45.78, lon: 4.75, url: "https://www.42lyon.fr" },
  { id: "1337-khouribga", name: "1337 Khouribga", city: "Khouribga", country: "Morocco", region: "Africa", year: 2018, lat: 32.88, lon: -6.9, url: "https://1337.ma/" },
  { id: "42-brussels", name: "42 Brussels", city: "Brussels", country: "Belgium", region: "Europe", year: 2018, lat: 50.85, lon: 4.36, url: "https://42belgium.be/en/" },
  { id: "codam", name: "Codam", city: "Amsterdam", country: "Netherlands", region: "Europe", year: 2018, lat: 52.37, lon: 4.92, url: "https://www.codam.nl" },
  { id: "1337-ben-guerir", name: "1337 Ben Guérir", city: "Ben Guérir", country: "Morocco", region: "Africa", year: 2019, lat: 32.22, lon: -7.94, url: "https://1337.ma/" },
  { id: "42-bangkok", name: "42 Bangkok", city: "Bangkok", country: "Thailand", region: "Asia", year: 2019, lat: 13.76, lon: 100.5, url: "https://www.42bangkok.com" },
  { id: "42-madrid", name: "42 Madrid", city: "Madrid", country: "Spain", region: "Europe", year: 2019, lat: 40.52, lon: -3.66, url: "https://www.42madrid.com/" },
  { id: "42-kuala-lumpur", name: "42 Kuala Lumpur", city: "Kuala Lumpur", country: "Malaysia", region: "Asia", year: 2020, lat: 3.14, lon: 101.69, url: "https://42malaysia.edu.my/" },
  { id: "42-lisboa", name: "42 Lisboa", city: "Lisbon", country: "Portugal", region: "Europe", year: 2020, lat: 38.7, lon: -9.43, url: "https://www.42lisboa.com" },
  { id: "42-nice", name: "42 Nice", city: "Nice", country: "France", region: "Europe", year: 2020, lat: 43.69, lon: 7.2, url: "https://www.42nice.fr/" },
  { id: "42-seoul", name: "42 Seoul", city: "Seoul", country: "South Korea", region: "Asia", year: 2020, lat: 37.49, lon: 127.07, url: "https://www.42network.org/campus/42-seoul/", note: "Still listed in the network directory. Korean sources report it wound down in September 2026." },
  { id: "42-sao-paulo", name: "42 São Paulo", city: "São Paulo", country: "Brazil", region: "Americas", year: 2020, lat: -23.56, lon: -46.69, url: "https://www.42sp.org.br" },
  { id: "42-tokyo", name: "42 Tokyo", city: "Tokyo", country: "Japan", region: "Asia", year: 2020, lat: 35.69, lon: 139.69, url: "https://42tokyo.jp" },
  { id: "42-yerevan", name: "42 Yerevan", city: "Yerevan", country: "Armenia", region: "Asia", year: 2020, lat: 40.2, lon: 44.48, url: "https://42yerevan.am" },
  { id: "42-abu-dhabi", name: "42 Abu Dhabi", city: "Abu Dhabi", country: "United Arab Emirates", region: "Asia", year: 2021, lat: 24.52, lon: 54.37, url: "https://www.42network.org/campus/42-abu-dhabi/" },
  { id: "42-barcelona", name: "42 Barcelona", city: "Barcelona", country: "Spain", region: "Europe", year: 2021, lat: 41.44, lon: 2.17, url: "https://www.42barcelona.com/" },
  { id: "42-heilbronn", name: "42 Heilbronn", city: "Heilbronn", country: "Germany", region: "Europe", year: 2021, lat: 49.14, lon: 9.2, url: "https://www.42heilbronn.de" },
  { id: "42-istanbul", name: "42 Istanbul", city: "Istanbul", country: "Turkey", region: "Europe", year: 2021, lat: 41.1, lon: 28.98, url: "https://42turkiye.com.tr/" },
  { id: "42-kocaeli", name: "42 Kocaeli", city: "Kocaeli", country: "Turkey", region: "Asia", year: 2021, lat: 40.76, lon: 29.92, url: "https://42turkiye.com.tr/" },
  { id: "42-lausanne", name: "42 Lausanne", city: "Lausanne", country: "Switzerland", region: "Europe", year: 2021, lat: 46.52, lon: 6.6, url: "https://www.42lausanne.ch" },
  { id: "42-mulhouse", name: "42 Mulhouse", city: "Mulhouse", country: "France", region: "Europe", year: 2021, lat: 47.75, lon: 7.33, url: "https://www.42mulhouse.fr/" },
  { id: "42-roma", name: "42 Roma", city: "Rome", country: "Italy", region: "Europe", year: 2021, lat: 41.9, lon: 12.5, url: "https://42roma.it/" },
  { id: "42-urduliz", name: "42 Urduliz", city: "Urduliz", country: "Spain", region: "Europe", year: 2021, lat: 43.38, lon: -2.96, url: "https://www.42urduliz.com/" },
  { id: "42-wolfsburg", name: "42 Wolfsburg", city: "Wolfsburg", country: "Germany", region: "Europe", year: 2021, lat: 52.43, lon: 10.79, url: "https://42wolfsburg.de/" },
  { id: "1337-med", name: "1337 Med", city: "Tétouan", country: "Morocco", region: "Africa", year: 2022, lat: 35.59, lon: -5.36, url: "https://1337.ma/" },
  { id: "42-angouleme", name: "42 Angoulême", city: "Angoulême", country: "France", region: "Europe", year: 2022, lat: 45.66, lon: 0.16, url: "https://42angouleme.fr/" },
  { id: "42-antwerp", name: "42 Antwerp", city: "Antwerp", country: "Belgium", region: "Europe", year: 2022, lat: 51.21, lon: 4.42, url: "https://42belgium.be/en/" },
  { id: "42-belo-horizonte", name: "42 Belo Horizonte", city: "Belo Horizonte", country: "Brazil", region: "Americas", year: 2022, lat: -19.92, lon: -43.93, url: "https://www.42sp.org.br/" },
  { id: "42-berlin", name: "42 Berlin", city: "Berlin", country: "Germany", region: "Europe", year: 2022, lat: 52.52, lon: 13.4, url: "https://42berlin.de/" },
  { id: "42-firenze", name: "42 Firenze", city: "Florence", country: "Italy", region: "Europe", year: 2022, lat: 43.77, lon: 11.25, url: "https://42firenze.it/" },
  { id: "42-luxembourg", name: "42 Luxembourg", city: "Luxembourg", country: "Luxembourg", region: "Europe", year: 2022, lat: 49.61, lon: 6.13, url: "https://42luxembourg.lu/" },
  { id: "42-malaga", name: "42 Málaga", city: "Málaga", country: "Spain", region: "Europe", year: 2022, lat: 36.7, lon: -4.44, url: "https://www.42malaga.com" },
  { id: "42-porto", name: "42 Porto", city: "Porto", country: "Portugal", region: "Europe", year: 2022, lat: 41.15, lon: -8.61, url: "https://42porto.com/" },
  { id: "42-prague", name: "42 Prague", city: "Prague", country: "Czech Republic", region: "Europe", year: 2022, lat: 50.11, lon: 14.52, url: "https://www.42prague.com/" },
  { id: "42-rio", name: "42 Rio", city: "Rio de Janeiro", country: "Brazil", region: "Americas", year: 2022, lat: -22.91, lon: -43.2, url: "https://42.rio/" },
  { id: "42-vienna", name: "42 Vienna", city: "Vienna", country: "Austria", region: "Europe", year: 2022, lat: 48.21, lon: 16.37, url: "https://www.42vienna.com" },
  { id: "42-amman", name: "42 Amman", city: "Amman", country: "Jordan", region: "Asia", year: 2023, lat: 31.95, lon: 35.89, url: "https://42amman.com/" },
  { id: "42-antananarivo", name: "42 Antananarivo", city: "Antananarivo", country: "Madagascar", region: "Africa", year: 2023, lat: -18.93, lon: 47.52, url: "https://42antananarivo.mg/" },
  { id: "42-gyeongsan", name: "42 Gyeongsan", city: "Gyeongsan", country: "South Korea", region: "Asia", year: 2023, lat: 35.9, lon: 128.85, url: "https://www.42network.org/campus/42-gyeongsan/" },
  { id: "42-le-havre", name: "42 Le Havre", city: "Le Havre", country: "France", region: "Europe", year: 2023, lat: 49.49, lon: 0.13, url: "https://www.42lehavre.fr/" },
  { id: "42-london", name: "42 London", city: "London", country: "United Kingdom", region: "Europe", year: 2023, lat: 51.52, lon: -0.07, url: "https://www.42network.org/campus/42-london/" },
  { id: "42-luanda", name: "42 Luanda", city: "Luanda", country: "Angola", region: "Africa", year: 2023, lat: -8.92, lon: 13.18, url: "https://www.42luanda.com" },
  { id: "42-perpignan", name: "42 Perpignan", city: "Perpignan", country: "France", region: "Europe", year: 2023, lat: 42.69, lon: 2.89, url: "https://42perpignan.fr/" },
  { id: "42-singapore", name: "42 Singapore", city: "Singapore", country: "Singapore", region: "Asia", year: 2023, lat: 1.35, lon: 103.81, url: "https://www.42singapore.sg/" },
  { id: "42-warsaw", name: "42 Warsaw", city: "Warsaw", country: "Poland", region: "Europe", year: 2023, lat: 52.24, lon: 20.98, url: "https://42warsaw.pl/" },
  { id: "1337-rabat", name: "1337 Rabat", city: "Rabat", country: "Morocco", region: "Africa", year: 2024, lat: 34.02, lon: -6.84, url: "https://1337.ma/" },
  { id: "42-beirut", name: "42 Beirut", city: "Beirut", country: "Lebanon", region: "Asia", year: 2024, lat: 33.89, lon: 35.5, url: "https://www.42beirut.com" },
  { id: "42-iskandar-puteri", name: "42 Iskandar Puteri", city: "Iskandar Puteri", country: "Malaysia", region: "Asia", year: 2024, lat: 1.45, lon: 103.61, url: "https://42malaysia.edu.my/" },
  { id: "42-irbid", name: "42 Irbid", city: "Irbid", country: "Jordan", region: "Asia", year: 2025, lat: 32.56, lon: 35.85, url: "https://42irbid.com/" },
  { id: "42-marseille", name: "42 Marseille", city: "Marseille", country: "France", region: "Europe", year: 2025, lat: 43.3, lon: 5.37, url: "https://42marseille.com/" },
  { id: "42-penang", name: "42 Penang", city: "Penang", country: "Malaysia", region: "Asia", year: 2025, lat: 5.41, lon: 100.26, url: "https://42malaysia.edu.my/" },
  { id: "42-tirana", name: "42 Tirana", city: "Tirana", country: "Albania", region: "Europe", year: 2025, lat: 41.32, lon: 19.82, url: "https://42tirana.al/" },
  { id: "42-wels", name: "42 Wels", city: "Wels", country: "Austria", region: "Europe", year: 2026, lat: 48.15, lon: 14.01, url: "https://www.42wels.at/en/" },
  { id: "42-zurich", name: "42 Zürich", city: "Zürich", country: "Switzerland", region: "Europe", year: 2026, lat: 47.42, lon: 8.56, url: "https://42zurich.ch/en/home/" },
  { id: "42-milano", name: "42 Milano", city: "Milan", country: "Italy", region: "Europe", year: null, lat: 45.46, lon: 9.19, url: "https://42milano.it/" },
  { id: "42-nablus", name: "42 Nablus", city: "Nablus", country: "Palestine", region: "Asia", year: null, lat: 32.22, lon: 35.26, url: "https://www.42network.org/campus/42-nablus/" },
];

export const regions: Region[] = ["Europe", "Asia", "Africa", "Americas"];
export const countries = [...new Set(campuses.map((c) => c.country))].sort();

/* Joining */

export const admission = [
  { title: "Play the online tests", body: "Logic and memory games. No coding involved." },
  { title: "Come to an introduction", body: "Meet the campus and hear how it works." },
  { title: "Swim for 26 days", body: "The Piscine decides who gets a place." },
];

export const links = {
  directory: "https://www.42network.org/42-schools/",
};
