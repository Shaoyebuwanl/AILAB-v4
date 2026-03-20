import type { GameMapNode } from "@/components/home/GameMap";

export type CourseId = "ai-editing" | "vibe-coding" | "ai-avatar";

export type MockCourse = {
  id: CourseId;
  title: string;
  chapter: {
    stageLabel: string;
    title: string;
  };
  nodes: GameMapNode[];
};

const courses: Record<CourseId, MockCourse> = {
  "ai-editing": {
    id: "ai-editing",
    title: "AI Editing",
    chapter: {
      stageLabel: "Stage 1 / Part 2",
      title: "AI Editing Basics",
    },
    nodes: [
      { id: "n1", type: "lesson", status: "completed", label: "L1", xOffset: "left" },
      { id: "n2", type: "lesson", status: "completed", label: "L2", xOffset: "center" },
      { id: "n3", type: "lesson", status: "current", label: "L3", xOffset: "right" },
      { id: "n4", type: "video", status: "available", label: "Tip", xOffset: "right" },
      { id: "n5", type: "chest", status: "locked", label: "Reward", xOffset: "center" },
      { id: "n6", type: "lesson", status: "locked", label: "L4", xOffset: "left" },
      { id: "n7", type: "video", status: "locked", label: "Tip", xOffset: "left" },
      { id: "n8", type: "checkpoint", status: "locked", label: "Checkpoint", xOffset: "center" },
    ],
  },
  "vibe-coding": {
    id: "vibe-coding",
    title: "Vibe Coding",
    chapter: {
      stageLabel: "Stage 1 / Build Track",
      title: "Ship Tiny Projects",
    },
    nodes: [
      { id: "vc1", type: "lesson", status: "completed", label: "L1 Pick", xOffset: "left" },
      { id: "vc2", type: "lesson", status: "current", label: "L2 Scope", xOffset: "center" },
      { id: "vc3", type: "video", status: "available", label: "Tip", xOffset: "right" },
      { id: "vc4", type: "lesson", status: "locked", label: "L3 Compare", xOffset: "right" },
      { id: "vc5", type: "chest", status: "locked", label: "Guide", xOffset: "center" },
      { id: "vc6", type: "checkpoint", status: "locked", label: "Clip", xOffset: "left" },
    ],
  },
  "ai-avatar": {
    id: "ai-avatar",
    title: "AI Avatar",
    chapter: {
      stageLabel: "Stage 1 / Creator Track",
      title: "Launch Your First Avatar",
    },
    nodes: [
      { id: "aa1", type: "lesson", status: "current", label: "L1", xOffset: "left" },
      { id: "aa2", type: "video", status: "available", label: "Tip", xOffset: "center" },
      { id: "aa3", type: "lesson", status: "locked", label: "L2", xOffset: "right" },
      { id: "aa4", type: "lesson", status: "locked", label: "L3", xOffset: "right" },
      { id: "aa5", type: "chest", status: "locked", label: "Reward", xOffset: "center" },
      { id: "aa6", type: "checkpoint", status: "locked", label: "Checkpoint", xOffset: "left" },
    ],
  },
};

export function getDefaultCourseId(): CourseId {
  return "ai-editing";
}

export function getAllCourses() {
  return Object.values(courses);
}

export function getCourseById(courseId: CourseId) {
  return courses[courseId];
}

export function getCourseForLessonId(lessonId: string) {
  return getAllCourses().find((course) =>
    course.nodes.some((node) => node.type === "lesson" && node.id === lessonId)
  );
}
