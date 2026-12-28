export type RoomId = "workshop" | "writing" | "girlhood" | "kitchen" | "miscellany";

export interface Room {
  id: RoomId;
  href: `/${RoomId}`;
  title: string;
  description: string;
}

export interface Image { src: string; alt: string }

export interface Project {
  id: string; title: string; kind: string; year: string; summary: string; role: string;
  stack: string[]; image?: string; url?: string; repoUrl?: string;
}
export interface Experience {
  id: string; role: string; company: string; period: string; summary: string;
}

export type ArchiveCategory = "essays" | "technical" | "learning";
export interface Article { title: string; dek: string; url: string }
export interface ArchiveEntry extends Article {
  category: ArchiveCategory; source: string; readTime: string; date: string;
}

export interface Note { type: string; title: string; note: string }
export interface Book { title: string; author: string; genre: string; status: "Favourite" | "Finished" | "Reading"; note: string }
export interface Watch { title: string; fullTitle: string; byline: string; type: "Film" | "Series"; rating: string; note: string }
export type Track = {
  label: string;
  title: string;
  byline: string;
  fullTitle: string;
  note: string;
  embedUrl: string;
  spotifyUrl: string;
};
export const recommendationCategories = ["Books", "Movies & TV", "Music", "Places & Experiences", "Fashion & Style", "Other"] as const;
export interface RecommendationInput { category: string; title: string; why: string; name: string }

export interface Recipe { time?: string; ingredients: string[]; steps: string[]; tip?: string }
export type FoodCategory = "nigerian" | "brunch" | "bakes" | "experiments";
export interface FoodEntry {
  id: string; category: FoodCategory; title: string; image: Image;
  /** Line under the photo. `handwritten` uses the annotation font. */
  cardText?: string; handwritten?: boolean; accent?: boolean;
  /** Small label beside the title when there is no recipe. */
  tag?: string;
  /** Shown in the expanded view. All optional. */
  date?: string; note?: string; annotation?: string; recipe?: Recipe;
  /** Tailwind height class that gives the masonry its rhythm. */
  height: string;
}

export interface MiscItem { id: string; title: string; body: string; url?: string }
