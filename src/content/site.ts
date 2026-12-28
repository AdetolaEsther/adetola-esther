import type { Room } from "@/types/content";

export const site = {
  name: "ADETOLA",
  description: "A personal digital world.",
  sampleContent: false
};

export const rooms: Room[] = [
  { id: "workshop", href: "/workshop", title: "Workshop", description: "Software engineering" },
  { id: "writing", href: "/writing", title: "Writing", description: "Essays, stories and notes" },
  { id: "girlhood", href: "/girlhood", title: "Girlhood Files", description: "Books, films, music and style" },
  { id: "kitchen", href: "/kitchen", title: "Kitchen", description: "Food photographs" },
  { id: "miscellany", href: "/miscellany", title: "Miscellany", description: "Experiments and curiosities" },
];

export const links = {
  cv: "/Aderibigbe%20Adetola%20Esther%20Resume.pdf",
  github: "https://github.com/AdetolaEsther",
  linkedin: "https://www.linkedin.com/in/aderibigbe-esther-2a6bb6207",
  substack: "",
  email: "adetolaesther5@gmail.com",
};