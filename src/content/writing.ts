import type { ArchiveCategory, ArchiveEntry, Article } from "@/types/content";

/** SAMPLE CONTENT from the Stitch design. None of these pieces exist; replace with your own. */
const url = (slug: string) => `https://example.com/adetola-writes/${slug}`;

export const publication = {
  title: "ADETOLA WRITES",
  location: "Lagos, Nigeria",
  issue: "Vol. IV · Issue No. 12",
  volume: "Vol. IV",
  edition: "Electric Editorial",
  motto: "an independent literary & technical journal — essays, fiction, code notes & field dispatches",
  author: {
    name: "Adetola",
    bio: "Adetola is a 25-year-old software engineer and writer based in Lagos, Nigeria. By day she architects web applications and design systems; by night she writes essays, short fiction, and notes on baking, fashion, and curiosity.",
  },
};

export const leadStory = {
  label: "Lead Essay", meta: "December 2026 · 8 min read",
  title: "The Architecture of Quiet Attention in an Age of Perpetual Feeds",
  standfirst: "What building software and kneading cardamom dough at midnight taught me about slowness, memory, and keeping a personal corner of the web alive.",
  opening: "Every medium teaches us a pace. A social timeline rewards the reflex; an independent publication rewards the second thought. When I first began keeping notebooks alongside my codebases in Lagos, I noticed that the sharpest engineering decisions rarely arrived at speed—they surfaced when I stepped away from the terminal long enough to finish a chapter or wait for yeast to bloom.",
  url: url("quiet-attention"),
};

export const editorsPicks: (Article & { label: string })[] = [
  { label: "Fiction · 6 min", title: "Rain on Third Mainland", dek: "A short story about a late-evening ferry, an unread letter, and the hum of generators after stormlight.", url: url("rain-on-third-mainland") },
  { label: "Technical · 10 min", title: "Design Tokens Without the Dogma", dek: "How to structure semantic color and typography scales that survive real product changes.", url: url("design-tokens-for-humans") },
  { label: "Field Note · 4 min", title: "On Keeping a Commonplace Book", dek: "Why collecting stray sentences, recipes, and TypeScript snippets in one place changes how you think.", url: url("on-keeping-a-commonplace-book") },
];

export const essays: (Article & { label: string; readTime: string })[] = [
  { label: "Essay · Nov 2026", title: "An Inheritance of Fabric & Starch", dek: "On my grandmother’s linen chest, dressing for oneself in a hurried city, and the quiet rebellion of personal style.", readTime: "7 min read", url: url("inheritance-of-fabric") },
  { label: "Short Story · Oct 2026", title: "The Bakery Before Dawn", dek: "Two strangers share a bench outside a shuttered pastry shop at 5:30 a.m. while the city slowly wakes.", readTime: "9 min read", url: url("the-bakery-on-awolowo") },
  { label: "Essay · Sep 2026", title: "Refusing to Be Just One Thing", dek: "Why the pressure to niche down flattens creative life—and how engineering and writing sharpen each other.", readTime: "5 min read", url: url("refusing-single-labels") },
];

export const technical: (Article & { label: string; readTime: string })[] = [
  { label: "Engineering · Architecture", readTime: "12 min read", title: "Taming Multi-Step Flows with Explicit State Machines", dek: "Replacing fragile boolean flags with predictable state transitions in React and TypeScript applications.", url: url("state-machines-in-ui") },
  { label: "Documentation · Accessibility", readTime: "9 min read", title: "Choreographing Accessible Motion on the Web", dek: "How to build expressive page transitions and micro-interactions that honour reduced-motion preferences and 60fps budgets.", url: url("accessible-motion") },
];

export const notes: (Article & { label: string })[] = [
  { label: "note #14", title: "Why CSS Subgrid Changed My Editorial Layouts", dek: "Aligning nested magazine headlines and metadata baselines without brittle fixed heights.", url: url("notes/css-subgrid") },
  { label: "note #13", title: "Building Margin Sidenotes in MDX", dek: "A remark plugin experiment for rendering Tufte-style marginalia that collapse cleanly on mobile.", url: url("notes/mdx-footnotes") },
  { label: "note #12", title: "Reading Technical Papers with a Fountain Pen", dek: "Printing distributed systems papers to annotate in the margins improved my retention overnight.", url: url("notes/reading-slowly") },
];

export const archiveFilters: { value: ArchiveCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "essays", label: "Essays & Stories" },
  { value: "technical", label: "Technical" },
  { value: "learning", label: "Learning in Public" },
];

export const archive: ArchiveEntry[] = [
  { category: "essays", title: "The Architecture of Quiet Attention", dek: "Slowness, memory, and keeping a personal corner of the web alive.", source: "Adetola Writes", readTime: "8 min", date: "Dec 2026", url: url("quiet-attention") },
  { category: "technical", title: "Taming Multi-Step Flows with Explicit State Machines", dek: "Replacing fragile boolean flags with predictable state transitions in TypeScript.", source: "Substack", readTime: "12 min", date: "Nov 2026", url: url("state-machines-in-ui") },
  { category: "essays", title: "Rain on Third Mainland", dek: "Short fiction set on a rainy evening crossing in Lagos.", source: "Literary Issue", readTime: "6 min", date: "Oct 2026", url: url("rain-on-third-mainland") },
  { category: "learning", title: "Why CSS Subgrid Changed My Editorial Layouts", dek: "Aligning nested magazine headlines and metadata baselines cleanly.", source: "Field Notes", readTime: "4 min", date: "Sep 2026", url: url("notes/css-subgrid") },
  { category: "technical", title: "Design Tokens Without the Dogma", dek: "Structuring semantic color and typography scales that last.", source: "Engineering Blog", readTime: "10 min", date: "Aug 2026", url: url("design-tokens-for-humans") },
];
