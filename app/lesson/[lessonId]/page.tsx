import { notFound } from "next/navigation";
import AppShell from "@/components/shell/AppShell";
import BottomTabBar from "@/components/navigation/BottomTabBar";
import ScreenHeader from "@/components/navigation/ScreenHeader";
import LessonTaskCard from "@/components/lesson/LessonTaskCard";
import { getLessonMockData } from "@/lib/mockLessonData";

type LessonPageProps = {
  params: Promise<{
    lessonId: string;
  }>;
};

export default async function LessonPage({ params }: LessonPageProps) {
  const { lessonId } = await params;
  const lesson = getLessonMockData(lessonId);

  if (!lesson) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#eef1f6] flex items-center justify-center p-6">
      <AppShell
        topBar={
          <ScreenHeader
            title={lesson.title}
            subtitle={lesson.unitLabel}
            backHref="/"
            backLabel="Home"
          />
        }
        bottomBar={<BottomTabBar activeTab="home" />}
      >
        <div className="px-4 pt-4 pb-6">
          <LessonTaskCard lesson={lesson} />
        </div>
      </AppShell>
    </main>
  );
}
