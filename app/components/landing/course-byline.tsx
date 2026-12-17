import { BookOpen, User } from "lucide-react";

export function CourseByline({
  course,
}: {
  course: { instructorName: string | null; lessonCount: number };
}) {
  return (
    <>
      <span className="flex items-center gap-1">
        <User className="size-3" />
        {course.instructorName ?? "Instructor"}
      </span>
      <span className="flex items-center gap-1">
        <BookOpen className="size-3" />
        {course.lessonCount} lessons
      </span>
    </>
  );
}
