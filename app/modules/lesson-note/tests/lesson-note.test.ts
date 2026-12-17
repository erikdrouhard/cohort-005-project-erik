import { describe, expect, it } from "vitest";
import { describeNoteDraft } from "../index";
import { MAX_NOTE_LENGTH } from "~/lib/notes";

describe("describeNoteDraft", () => {
  it("cannot save an empty draft when there is no note yet", () => {
    expect(describeNoteDraft("", null)).toEqual({
      length: 0,
      maxLength: MAX_NOTE_LENGTH,
      tooLong: false,
      unsaved: false,
      canSave: false,
    });
  });

  it("cannot save a draft of only whitespace", () => {
    const state = describeNoteDraft("   \n ", null);
    expect(state.canSave).toBe(false);
    expect(state.length).toBe(0);
  });

  it("can save a new draft with text in it", () => {
    const state = describeNoteDraft("Generics are like parameters", null);
    expect(state.unsaved).toBe(true);
    expect(state.canSave).toBe(true);
  });

  it("is saved when the draft matches the stored note", () => {
    const state = describeNoteDraft("my note", "my note");
    expect(state.unsaved).toBe(false);
    expect(state.canSave).toBe(false);
  });

  it("ignores surrounding whitespace, which the server trims anyway", () => {
    expect(describeNoteDraft("  my note \n", "my note").unsaved).toBe(false);
  });

  it("is unsaved once the draft is edited", () => {
    const state = describeNoteDraft("my note, edited", "my note");
    expect(state.unsaved).toBe(true);
    expect(state.canSave).toBe(true);
  });

  it("cannot save a cleared note, because the server refuses an empty one", () => {
    const state = describeNoteDraft("  ", "my note");
    expect(state.unsaved).toBe(true);
    expect(state.canSave).toBe(false);
  });

  it("counts what will be saved, without surrounding whitespace", () => {
    expect(describeNoteDraft(" ab ", null).length).toBe(2);
  });

  it("allows a note exactly at the limit", () => {
    const state = describeNoteDraft("a".repeat(MAX_NOTE_LENGTH), null);
    expect(state.tooLong).toBe(false);
    expect(state.canSave).toBe(true);
  });

  it("refuses a note over the limit", () => {
    const state = describeNoteDraft("a".repeat(MAX_NOTE_LENGTH + 1), null);
    expect(state.tooLong).toBe(true);
    expect(state.canSave).toBe(false);
  });

  it("measures the limit after trimming", () => {
    const state = describeNoteDraft(` ${"a".repeat(MAX_NOTE_LENGTH)} `, null);
    expect(state.tooLong).toBe(false);
    expect(state.canSave).toBe(true);
    expect(state.length).toBe(MAX_NOTE_LENGTH);
  });
});
