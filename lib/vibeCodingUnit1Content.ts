import type { CourseId } from "@/lib/mockCourses";

export type VibeCodingUnit1LessonMeta = {
  id: string;
  title: string;
  learningGoal: string;
  introTitle: string;
  introSubtitle: string;
  estimatedMinutes: number;
  xpEarned: number;
  rewardText?: string;
  nextHook?: string;
};

export type VibeCodingUnit1Content = {
  courseId: CourseId;
  unitId: string;
  unitTitle: string;
  lessons: VibeCodingUnit1LessonMeta[];
};

export const vibeCodingUnit1Content: VibeCodingUnit1Content = {
  courseId: "vibe-coding",
  unitId: "vibe-coding-unit-1",
  unitTitle: "Ship Tiny Projects",
  lessons: [
    {
      id: "vc-u1-l1",
      title: "Pick a tiny build idea",
      learningGoal:
        "Choose a tiny app idea that feels realistic for a first AI-built project.",
      introTitle: "Pick one tiny build worth shipping",
      introSubtitle:
        "Start with one small app idea that feels clear, exciting, and realistic to finish with AI help.",
      estimatedMinutes: 2,
      xpEarned: 8,
      rewardText: "+8 XP for picking a small, shippable app direction.",
      nextHook: "Next: cut your idea down to the 3 features that matter most.",
    },
    {
      id: "vc-u1-l2",
      title: "Cut it down to 3 features",
      learningGoal:
        "Reduce a messy idea into three core features that keep the first version focused.",
      introTitle: "Make the scope feel safe",
      introSubtitle:
        "Pick only the features that matter most so your first version stays simple.",
      estimatedMinutes: 3,
      xpEarned: 10,
    },
    {
      id: "vc-u1-l3",
      title: "Choose the stronger prompt",
      learningGoal:
        "Learn to spot which build prompt is clearer, smaller, and more usable for an AI coding tool.",
      introTitle: "Pick the better prompt",
      introSubtitle:
        "Compare two prompts and choose the one that gives a cleaner build direction.",
      estimatedMinutes: 3,
      xpEarned: 11,
    },
    {
      id: "vc-u1-l4",
      title: "Rewrite a vague prompt",
      learningGoal:
        "Practice rewriting a fuzzy build request into a prompt that feels more specific and shippable.",
      introTitle: "Tighten a vague idea",
      introSubtitle:
        "Rewrite a weak prompt so the tool gets a clearer target, tone, and feature scope.",
      estimatedMinutes: 3,
      xpEarned: 12,
    },
    {
      id: "vc-u1-l5",
      title: "Ship your first build spec",
      learningGoal:
        "Combine your app idea, core features, and stronger prompt into one simple first-build spec.",
      introTitle: "Package the build clearly",
      introSubtitle:
        "Finish Unit 1 with a lightweight spec you could hand to an AI coding tool or use yourself.",
      estimatedMinutes: 4,
      xpEarned: 15,
    },
  ],
};

export function getVibeCodingUnit1LessonMeta(lessonId: string) {
  return vibeCodingUnit1Content.lessons.find((lesson) => lesson.id === lessonId);
}
