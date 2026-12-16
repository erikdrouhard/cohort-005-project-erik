import { describeDraft as describe } from "./lib/draft";

export type { NoteDraftState } from "./lib/draft";

/**
 * What the Lesson page's note editor shows for the Student's current draft:
 * the character count against the limit, whether the draft is unsaved, and
 * whether Save is worth pressing. `savedBody` is the stored Note, or null if
 * the Student has not written one.
 */
export function describeNoteDraft(draft: string, savedBody: string | null) {
  return describe(draft, savedBody);
}
