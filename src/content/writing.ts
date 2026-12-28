import type { ArchiveCategory, ArchiveEntry, Article } from "@/types/content";


export const publication = {
  title: "ADETOLA WRITES",
  location: "Lagos, Nigeria",
  issue: "Vol. IV · Issue No. 12",
  volume: "Vol. IV",
  edition: "Personal writing portfolio",
  motto: "an independent literary & technical journal — essays, fiction, code notes & field dispatches",
  author: {
    name: "Adetola",
    bio: "Adetola is a 25-year-old software engineer and writer based in Lagos, Nigeria. By day she architects web applications and design systems; by night she writes essays, short fiction, and notes on baking, fashion, and curiosity.",
  },
};

export const leadStory = {
  label: "Lead Essay", meta: "March 2026 · 8 min read",
  title: "Why Is Everyone So F*cking Serious?",
  standfirst: "For a while now, I’ve had just one question that I haven’t been able to get out of my head, Why is everyone so serious? Not serious in the “focused” way, or serious in the “building your life” way. I mean serious in the way that feels heavy, tight. Almost performative and routine based.",
  opening: "There’s something about crossing into adulthood that changes the tone of every conversation.\n\n“What are you doing with your life?”\n“At your age?”\n“Don’t you know you’re grown?”\n\n“Hope you’ve started investing and saving?”\n\n“When will you get married?”\n\n“What’s next?”\n\nAnd suddenly, you’re not just living. You’re being evaluated.\n\nEntering your mid-twenties feels like standing under a spotlight you never asked for.\n\nYou start measuring your life against the countdown to 30. You panic about “wasting” your twenties. You work harder, push yourself further, and silence the parts of you that feel unserious. Because somewhere along the way, you’ve convinced yourself that you can’t spend your twenties hustling and still be doing the same thing in your thirties.",
  url: "https://adetolaesther.substack.com/p/why-is-everyone-so-fking-serious",
};

export const editorsPicks: (Article & { label: string })[] = [
  {
    label: "Technical · 5 min read",
    title: "SEO and Next.js: How to Implement and Optimize for Better Results",
    dek: "A practical introduction to search engine optimization and how to improve the visibility of Next.js applications through organic search.",
    url: "https://dev.to/adetolaesther/seo-and-nextjs-how-to-implement-and-optimize-for-better-results-54pj",
  },
  {
    label: "Fiction · 8 min read",
    title: "The Summer I Nearly Craze",
    dek: "The worst moments don't always arrive in a thunderclap. Sometimes, they creep in slowly, quietly, until they take over everything.",
    url: "https://adetolaesther5.wordpress.com/2025/11/04/the-summer-i-nearly-craze/",
  },
  {
    label: "Love & Lagos City · 7 min read",
    title: "The No-Strings Theory",
    dek: "On Lagos dating culture, situationships, mixed signals, and the curious ways people avoid commitment while behaving like they're in relationships.",
    url: "https://sexandlagoscity.substack.com/p/the-no-strings-theory",
  },
];
export const essays: (Article & { label: string; readTime: string })[] = [
  {
    label: "Essay · Love & Lagos City",
    title: "The Friend Zone",
    dek: "A story about friendship, boundaries, and what happens when those boundaries begin to blur or get broken.",
    readTime: "Read on Substack",
    url: "https://sexandlagoscity.substack.com/p/the-friend-zone",
  },
  {
    label: "Story · Love & Lagos City",
    title: "An Unholy Encounter",
    dek: "The Christian brother paradox: how the seemingly innocent, church-going men sometimes turn out to be the complete opposite behind closed doors. And apparently, they're some of the wildest people to get involved with.",
    readTime: "Read on Substack",
    url: "https://sexandlagoscity.substack.com/p/an-unholy-encounter",
  },
  {
    label: "Essay · Love & Lagos City",
    title: "The Exception",
    dek: "There's a saying that every general rule has an exception. But who are we willing to break that rule for?",
    readTime: "Read on Substack",
    url: "https://sexandlagoscity.substack.com/p/the-exception",
  },
];

export const technical: (Article & { label: string; readTime: string })[] = [
  {
    label: "Git · Version Control",
    readTime: "5 min read",
    title: "Git as an Onion",
    dek: "An exploration of Git through the layers of an onion, making its concepts and underlying structure easier to understand.",
    url: "https://dev.to/adetolaesther/git-as-an-onion-279",
  },
  {
    label: "Web Development · Accessibility",
    readTime: "3 min read",
    title: "Accessibility",
    dek: "An introduction to web accessibility and the importance of building digital experiences that everyone can use.",
    url: "https://dev.to/adetolaesther/accessibility-1913",
  },
];
export const notes: (Article & { label: string })[] = [
  {
    label: "Go · Data Structures",
    title: "Data Structures in Go: Maps",
    dek: "Exploring maps in Go, how key-value pairs work, and how to store and retrieve data using this built-in data structure.",
    url: "https://dev.to/adetolaesther/data-structures-in-gomaps-1h0k",
  },
  {
    label: "Go · Data Structures",
    title: "Data Structures in Go: Arrays and Slices",
    dek: "Understanding arrays and slices in Go, their differences, and how they help organise and work with collections of data.",
    url: "https://dev.to/adetolaesther/data-structures-in-goarrays-and-slices-57ek",
  },
  {
    label: "Go · Getting Started",
    title: "Go: Introduction and Core Syntax",
    dek: "An introduction to Go and its core syntax, documenting the fundamentals of learning and getting started with the language.",
    url: "https://dev.to/adetolaesther/go-introduction-and-core-syntax-26ol",
  },
];

export const archiveFilters: { value: ArchiveCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "essays", label: "Essays & Stories" },
  { value: "technical", label: "Technical" },
  { value: "learning", label: "Learning in Public" },
];

export const archive: ArchiveEntry[] = [
  {
    category: "essays",
    title: "Law of Attraction",
    dek: "A story published on Love & Lagos City.",
    source: "Love & Lagos City",
    readTime: "Read on Substack",
    date: "",
    url: "https://sexandlagoscity.substack.com/p/law-of-attraction",
  },
  {
    category: "essays",
    title: "The Other Woman",
    dek: "A story published on Love & Lagos City.",
    source: "Love & Lagos City",
    readTime: "Read on Substack",
    date: "",
    url: "https://sexandlagoscity.substack.com/p/the-other-woman",
  },
  {
    category: "technical",
    title: "A Beginner's Guide to Three.js",
    dek: "An introduction to Three.js and getting started with 3D graphics on the web.",
    source: "Dev.to",
    readTime: "Read on Dev.to",
    date: "",
    url: "https://dev.to/adetolaesther/a-beginners-guide-to-threejs-ob5",
  },
  {
    category: "learning",
    title: "Some Cool Web APIs",
    dek: "Exploring useful browser APIs and the possibilities they offer when building for the web.",
    source: "Dev.to",
    readTime: "Read on Dev.to",
    date: "",
    url: "https://dev.to/adetolaesther/some-cool-web-apis-20m2",
  },
];