export type HeroAction = { label: string; to: string };

export type HeroActions = { primary: HeroAction; secondary: HeroAction };

export type CatalogueStat = { value: string; label: string };

export function actionsFor(signedIn: boolean): HeroActions {
  if (signedIn) {
    return {
      primary: { label: "Go to your dashboard", to: "/dashboard" },
      secondary: { label: "Browse courses", to: "/courses" },
    };
  }
  return {
    primary: { label: "Browse courses", to: "/courses" },
    secondary: { label: "Create a free account", to: "/signup" },
  };
}

type Count = { count: number; singular: string; plural: string; cap: number };

function countStat({ count, singular, plural, cap }: Count): CatalogueStat {
  // The count comes from a query capped at `cap`, so reaching it means "at
  // least", not "exactly".
  const value = count >= cap ? `${cap}+` : String(count);
  return { value, label: count === 1 ? singular : plural };
}

export function statsFor(
  courseCount: number,
  categoryCount: number,
  courseCap: number
): CatalogueStat[] {
  return [
    countStat({
      count: courseCount,
      singular: "course",
      plural: "courses",
      cap: courseCap,
    }),
    countStat({
      count: categoryCount,
      singular: "category",
      plural: "categories",
      cap: Infinity,
    }),
  ];
}
