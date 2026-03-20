import type { LessonCoachAction } from "@/lib/mockLessonData";

export type CoachMode = "mock" | "live";

export type CoachNextAction =
  | "continue_writing"
  | "ready_to_continue"
  | "revise_answer"
  | "try_again_later";

export type CoachRequest = {
  lessonId: string;
  stepIndex: number;
  action: LessonCoachAction;
  answer: string;
};

export type CoachResponse = {
  message: string;
  nextAction: CoachNextAction;
  mode: CoachMode;
};
