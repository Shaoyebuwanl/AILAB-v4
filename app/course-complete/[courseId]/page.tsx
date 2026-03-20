import { notFound } from "next/navigation";
import CourseCompleteScreen from "@/components/course-complete/CourseCompleteScreen";
import type { CourseId } from "@/lib/mockCourses";

type CourseCompletePageProps = {
  params: Promise<{
    courseId: string;
  }>;
};

function isCourseId(value: string): value is CourseId {
  return value === "ai-editing" || value === "vibe-coding" || value === "ai-avatar";
}

export default async function CourseCompletePage({
  params,
}: CourseCompletePageProps) {
  const { courseId } = await params;

  if (!isCourseId(courseId)) {
    notFound();
  }

  return <CourseCompleteScreen courseId={courseId} />;
}
