import type { RecommendationInput } from "@/types/content";

export type SubmitResult = { delivered: true } | { delivered: false };

/**
 * Email integration goes here: send `input` to an API route or form service and
 * return { delivered: true } ONLY when that service confirms it accepted the note.
 */
export async function submitRecommendation(input: RecommendationInput): Promise<SubmitResult> {
  void input;
  return { delivered: false };
}
