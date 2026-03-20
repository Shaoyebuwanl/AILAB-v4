import { notFound, redirect } from "next/navigation";
import AppShell from "@/components/shell/AppShell";
import BottomTabBar from "@/components/navigation/BottomTabBar";
import ScreenHeader from "@/components/navigation/ScreenHeader";
import ResultSummary from "@/components/result/ResultSummary";
import { getLessonMockData } from "@/lib/mockLessonData";

type ResultPageProps = {
  searchParams: Promise<{
    lessonId?: string;
    answer?: string;
    nextLessonId?: string;
  }>;
};

export default async function ResultPage({ searchParams }: ResultPageProps) {
  const { lessonId, answer, nextLessonId } = await searchParams;

  if (!lessonId || !answer?.trim()) {
    redirect("/");
  }

  const lesson = getLessonMockData(lessonId);

  if (!lesson) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#eef1f6] flex items-center justify-center p-6">
      <AppShell
        topBar={
          <ScreenHeader
            title="Lesson Result"
            subtitle={lesson.unitLabel}
            backHref={`/lesson/${lesson.id}`}
            backLabel="Back"
          />
        }
        bottomBar={<BottomTabBar activeTab="home" />}
      >
        <div className="px-4 pt-4 pb-6">
          <ResultSummary
            lesson={lesson}
            answer={answer.trim()}
            nextLessonId={nextLessonId ?? null}
          />
        </div>
      </AppShell>
    </main>
  );
}
