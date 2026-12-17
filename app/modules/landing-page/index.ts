import { actionsFor, statsFor } from "./lib/hero";

export type { CatalogueStat, HeroAction, HeroActions } from "./lib/hero";

/**
 * How many published courses the landing page loader reads. The course
 * count shown in the hero is the length of that result, so it cannot go
 * past this number.
 */
export const LANDING_COURSE_LIMIT = 50;

/**
 * The two buttons in the landing page hero. A visitor is sent to the
 * catalogue and offered an account; a signed-in person is sent back to
 * their dashboard.
 */
export function heroActions(signedIn: boolean) {
  return actionsFor(signedIn);
}

/**
 * The figures under the hero buttons: published courses and categories,
 * with singular labels for a count of one. A course count that reached
 * `LANDING_COURSE_LIMIT` reads as "50+", because the real number may be
 * higher.
 */
export function catalogueStats(courseCount: number, categoryCount: number) {
  return statsFor(courseCount, categoryCount, LANDING_COURSE_LIMIT);
}
