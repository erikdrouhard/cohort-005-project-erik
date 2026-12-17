import { Link } from "react-router";
import { ArrowRight, BookOpen, User } from "lucide-react";
import { Button } from "~/components/ui/button";
import { CourseImage } from "~/components/course-image";
import type { CatalogueStat, HeroActions } from "~/modules/landing-page";

export type HeroCourse = {
  title: string;
  slug: string;
  description: string | null;
  coverImageUrl: string | null;
  instructorName: string | null;
  categoryName: string | null;
  lessonCount: number;
};

export function LandingHero({
  actions,
  stats,
  course,
}: {
  actions: HeroActions;
  stats: CatalogueStat[];
  course: HeroCourse | undefined;
}) {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-linear-to-br from-transparent via-transparent to-primary/5"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 py-20 lg:grid-cols-[1.1fr_1fr] lg:py-28">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            Courses for developers
          </p>
          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Learn to code,
            <br />
            <span className="text-muted-foreground">at your own pace.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Structured courses built by experienced instructors. Track your
            progress, take quizzes, and build real-world skills.
          </p>
          <HeroButtons actions={actions} />
          <HeroStats stats={stats} />
        </div>
        {course && <HeroCourseCard course={course} />}
      </div>
    </section>
  );
}

function HeroButtons({ actions }: { actions: HeroActions }) {
  return (
    <div className="mt-10 flex flex-wrap items-center gap-3">
      <Button asChild size="lg">
        <Link to={actions.primary.to}>
          {actions.primary.label}
          <ArrowRight className="ml-2 size-4" />
        </Link>
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link to={actions.secondary.to}>{actions.secondary.label}</Link>
      </Button>
    </div>
  );
}

function HeroStats({ stats }: { stats: CatalogueStat[] }) {
  return (
    <dl className="mt-12 flex gap-10 border-t border-border pt-6">
      {[...stats, SELF_PACED].map((stat) => (
        // The label is the term and the figure its description, but the
        // figure reads first on screen, so the column is reversed.
        <div key={stat.label} className="flex flex-col-reverse">
          <dt className="text-sm text-muted-foreground">{stat.label}</dt>
          <dd className="text-3xl font-bold tracking-tight">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}

const SELF_PACED: CatalogueStat = { value: "Any time", label: "self-paced" };

function HeroCourseCard({ course }: { course: HeroCourse }) {
  return (
    <div className="relative hidden lg:block">
      <div
        aria-hidden
        className="absolute -right-4 -bottom-4 h-full w-full rounded-2xl border border-border bg-muted"
      />
      <Link
        to={`/courses/${course.slug}`}
        className="group relative block overflow-hidden rounded-2xl border border-border bg-card shadow-xl transition-transform hover:-translate-y-1"
      >
        <CourseImage
          src={course.coverImageUrl}
          alt={course.title}
          className="aspect-video w-full object-cover"
        />
        <div className="p-6">
          <p className="text-xs font-medium uppercase tracking-wider text-primary">
            New{course.categoryName ? ` in ${course.categoryName}` : ""}
          </p>
          <h2 className="mt-2 text-xl font-semibold group-hover:text-primary">
            {course.title}
          </h2>
          {course.description && (
            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
              {course.description}
            </p>
          )}
          <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <User className="size-3" />
              {course.instructorName ?? "Instructor"}
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="size-3" />
              {course.lessonCount} lessons
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}
