import type { CoachRequest, CoachResponse, CoachMode } from "@/lib/coach";
import { getLessonMockData, type LessonCoachAction } from "@/lib/mockLessonData";

function resolveCoachMode(): CoachMode {
  return process.env.AILAB_COACH_MODE === "live" ? "live" : "mock";
}

function isCoachAction(value: string): value is LessonCoachAction {
  return value === "hint" || value === "example" || value === "check";
}

export function isValidCoachRequest(value: unknown): value is CoachRequest {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Partial<CoachRequest>;

  return (
    typeof candidate.lessonId === "string" &&
    typeof candidate.stepIndex === "number" &&
    Number.isInteger(candidate.stepIndex) &&
    isCoachAction(String(candidate.action)) &&
    typeof candidate.answer === "string"
  );
}

export function getMockCoachResponse(request: CoachRequest): CoachResponse {
  const lesson = getLessonMockData(request.lessonId);
  const step = lesson?.steps[request.stepIndex];

  if (!lesson || !step) {
    return {
      mode: "mock",
      message: "AI Coach could not find this lesson step. Try reopening the lesson.",
      nextAction: "try_again_later",
    };
  }

  if (request.action === "hint") {
    return {
      mode: "mock",
      message: getLessonSpecificHint(request, step.coach.hint),
      nextAction: "continue_writing",
    };
  }

  if (request.action === "example") {
    return {
      mode: "mock",
      message: getLessonSpecificExample(request, step.coach.example),
      nextAction: "continue_writing",
    };
  }

  return getLessonSpecificCheckResponse(request, step.coach.checkEmpty, step.coach.checkSuccess);
}

function getLessonSpecificHint(request: CoachRequest, fallback: string) {
  if (request.lessonId !== "vc1") {
    return fallback;
  }

  if (request.stepIndex === 0) {
    return "Start with one tiny app that does one clear job well.";
  }

  if (request.stepIndex === 1) {
    return "Choose the smallest idea you could explain and demo in one sentence.";
  }

  if (request.stepIndex === 2) {
    return "Aim for one user action and one result, not a full product pitch.";
  }

  return fallback;
}

function getLessonSpecificExample(request: CoachRequest, fallback: string) {
  if (request.lessonId !== "vc1") {
    return fallback;
  }

  if (request.stepIndex === 0) {
    return "A tiny page that suggests one focus playlist for your current mood is a strong first app idea.";
  }

  if (request.stepIndex === 1) {
    return "A tiny homework title generator is a better first build than a full student platform.";
  }

  if (request.stepIndex === 2) {
    return "My tiny app helps users choose a study playlist faster when they need to focus.";
  }

  return fallback;
}

function getLessonSpecificCheckResponse(
  request: CoachRequest,
  emptyFallback: string,
  successFallback: string
): CoachResponse {
  const answer = request.answer.trim();

  if (!answer) {
    return {
      mode: "mock",
      message: emptyFallback,
      nextAction: "revise_answer",
    };
  }

  if (request.lessonId !== "vc1") {
    return {
      mode: "mock",
      message: successFallback,
      nextAction: "ready_to_continue",
    };
  }

  if (request.stepIndex === 1) {
    const isCorrectChoice = answer === "B";

    return {
      mode: "mock",
      message: isCorrectChoice
        ? "Yes. That idea is small, useful, and focused on one clear job."
        : "That idea is still too large for a first AI build. Look for one tiny tool with one clear job.",
      nextAction: isCorrectChoice ? "ready_to_continue" : "revise_answer",
    };
  }

  if (request.stepIndex === 2) {
    const lowerAnswer = answer.toLowerCase();
    const broadSignals = [
      "platform",
      "marketplace",
      "community",
      "social",
      "network",
      "everything",
      "all-in-one",
      "amazon",
      "multiplayer",
      "3d",
      "open-world",
      "games",
    ];
    const hasBroadSignal = broadSignals.some((signal) =>
      lowerAnswer.includes(signal)
    );
    const hasTooManyActions =
      lowerAnswer.includes(" and ") ||
      lowerAnswer.includes(",") ||
      lowerAnswer.split(" ").length > 14;

    if (hasBroadSignal || hasTooManyActions) {
      return {
        mode: "mock",
        message:
          "Still a bit broad. Try one user action and one result, like helping users pick one playlist faster.",
        nextAction: "revise_answer",
      };
    }

    return {
      mode: "mock",
      message:
        "Nice. That sounds focused and small enough for a first AI-built app.",
      nextAction: "ready_to_continue",
    };
  }

  return {
    mode: "mock",
    message: successFallback,
    nextAction: "ready_to_continue",
  };
}

async function getLiveCoachResponse(request: CoachRequest): Promise<CoachResponse> {
  const lesson = getLessonMockData(request.lessonId);
  const step = lesson?.steps[request.stepIndex];

  return {
    mode: "live",
    message: step
      ? `Live AI Coach scaffolding is enabled for "${step.shortTitle}", but no real model provider is connected yet.`
      : "Live AI Coach scaffolding is enabled, but this step could not be loaded.",
    nextAction: "continue_writing",
  };
}

export async function generateCoachResponse(
  request: CoachRequest
): Promise<CoachResponse> {
  if (resolveCoachMode() === "live") {
    return getLiveCoachResponse(request);
  }

  return getMockCoachResponse(request);
}

export function getInvalidCoachResponse(): CoachResponse {
  return {
    mode: resolveCoachMode(),
    message: "AI Coach could not understand that request. Try again.",
    nextAction: "try_again_later",
  };
}
