import { describe, expect, it } from "vitest";
import { catalogueStats, heroActions, LANDING_COURSE_LIMIT } from "../index";

describe("heroActions", () => {
  it("sends someone signed out to the catalogue and offers an account", () => {
    expect(heroActions(false)).toEqual({
      primary: { label: "Browse courses", to: "/courses" },
      secondary: { label: "Create a free account", to: "/signup" },
    });
  });

  it("sends a signed-in person to their dashboard", () => {
    expect(heroActions(true)).toEqual({
      primary: { label: "Go to your dashboard", to: "/dashboard" },
      secondary: { label: "Browse courses", to: "/courses" },
    });
  });
});

describe("catalogueStats", () => {
  it("shows the course and category counts", () => {
    expect(catalogueStats(4, 5)).toEqual([
      { value: "4", label: "courses" },
      { value: "5", label: "categories" },
    ]);
  });

  it("uses the singular for a count of one", () => {
    expect(catalogueStats(1, 1)).toEqual([
      { value: "1", label: "course" },
      { value: "1", label: "category" },
    ]);
  });

  it("uses the plural for zero", () => {
    expect(catalogueStats(0, 0).map((s) => s.label)).toEqual([
      "courses",
      "categories",
    ]);
  });

  it("shows the exact count just under the limit", () => {
    expect(catalogueStats(LANDING_COURSE_LIMIT - 1, 2)[0].value).toBe(
      String(LANDING_COURSE_LIMIT - 1)
    );
  });

  it("marks a course count that reached the limit as a lower bound", () => {
    expect(catalogueStats(LANDING_COURSE_LIMIT, 2)[0].value).toBe(
      `${LANDING_COURSE_LIMIT}+`
    );
  });

  it("does not cap the category count", () => {
    expect(catalogueStats(3, 120)[1].value).toBe("120");
  });
});
