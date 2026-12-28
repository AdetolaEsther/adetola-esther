import { images } from "@/content/images";

/** SAMPLE COPY from the Stitch design. */
export const diary = {
  issue: "personal culture diary · issue 03",
  intro: "A digital scrapbook for books, cinema, music on repeat, 35mm photo dumps, morning runs, and getting dressed for no particular reason.",
  motto: "“curated, nostalgic & slightly unedited”",
  featured: {
    image: "../girlhood.jpg", alt: "Silk ribbon, 35mm film strip, and pearl editorial still life",
    caption: "film rolls, silk & Sunday mornings",
    title: "“Past Lives” & the Quiet Art of Rewatching",
    body: "I watched it twice in one weekend with a pot of spiced hibiscus tea. Few films capture how memory lives inside ordinary city walks and unspoken sentences.",
  },
  currentlyInto: [
    { label: "Sipping", text: "Iced hibiscus & ginger fizz after runs", accent: "border-dusty-pink", tone: "text-burgundy" },
    { label: "Wearing", text: "Oversized cream linen + vintage gold hoops", accent: "border-deep-plum", tone: "text-deep-plum" },
    { label: "Listening", text: "Cleo Sol & 90s neo-soul on rainy evenings", accent: "border-antique-gold", tone: "text-burgundy" },
    { label: "Collecting", text: "Independent print zines & cinema stubs", accent: "border-burgundy", tone: "text-deep-plum" },
  ],
  running: {
    title: "Running & Morning Miles", image: images.sneakers, alt: "Running shoes and canvas tote on a morning track",
    body: "Chasing slow 5Ks before the Lagos heat settles in, stretching on the living room rug, and discovering quiet neighborhood coffee stops afterwards.",
    goal: "Current Goal: 10K", note: "no pace pressure",
  },
  style: {
    title: "Linen, Silk & Gold Hoops", image: images.flatlay, alt: "Cream linen shirt, dusty pink silk scarf, and gold hoops flatlay",
    body: "Personal uniform notes: breathable cream linen, vintage tortoiseshell frames, a knotted dusty-pink scarf, and pieces that move easily from desk to dinner.",
    note: "personal archive — not a shop",
  },
};

export const photos = [
  { src: images.cafe, alt: "Iced matcha, pastry, paperback book, and film camera on a cafe table", caption: "Saturday café pages & matcha", tag: "Lagos" },
  { src: images.promenade, alt: "Coastal palms and sunset promenade in dusty pink light", caption: "golden hour by the water", tag: "6:15 PM" },
  { src: images.sneakers, alt: "Running sneakers and canvas tote on a morning path", caption: "post-5K morning light" },
];

export const extraPhotos = [
  { src: images.flatlay, alt: "Cream linen shirt, silk scarf, and gold hoops flatlay", caption: "packing light for a weekend away" },
  // { src: images.doorKitchen, alt: "Golden cardamom pastry on stoneware plate", caption: "fresh out of the oven before friends arrived" },
];
