import { MAX_NOTE_LENGTH } from "~/lib/notes";

export type NoteDraftState = {
  /**
   * Characters the server will store: the trimmed draft, so the counter and
   * `tooLong` never disagree.
   */
  length: number;
  maxLength: number;
  tooLong: boolean;
  /** The draft differs from the saved Note, so leaving now would lose it. */
  unsaved: boolean;
  canSave: boolean;
};

export function describeDraft(
  draft: string,
  savedBody: string | null
): NoteDraftState {
  const trimmed = draft.trim();
  const tooLong = trimmed.length > MAX_NOTE_LENGTH;
  // The server trims before it stores, so compare like with like: trailing
  // whitespace alone is not an unsaved change.
  const unsaved = trimmed !== (savedBody ?? "");

  return {
    length: trimmed.length,
    maxLength: MAX_NOTE_LENGTH,
    tooLong,
    unsaved,
    canSave: unsaved && trimmed.length > 0 && !tooLong,
  };
}
