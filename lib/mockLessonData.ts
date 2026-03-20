import type { CourseId } from "@/lib/mockCourses";

export type LessonCoachAction = "hint" | "example" | "check";
export type LessonInteractionType =
  | "review_card"
  | "single_choice"
  | "multi_select"
  | "compare"
  | "guided_fill"
  | "rewrite";

export type LessonStep = {
  id: string;
  shortTitle: string;
  instruction: string;
  inputLabel: string;
  placeholder: string;
  interactionType: LessonInteractionType;
  successCriteria: string;
  outputKey: string;
  guidedFillPrefix?: string;
  guidedFillSuffix?: string;
  choiceOptions?: Array<{
    id: string;
    label: string;
  }>;
  correctChoiceId?: string;
  choiceFeedback?: Record<string, string>;
  coach: {
    hint: string;
    example: string;
    checkEmpty: string;
    checkSuccess: string;
  };
};

export type LessonMock = {
  id: string;
  courseId: CourseId;
  unitId: string;
  title: string;
  unitLabel: string;
  learningGoal: string;
  introTitle: string;
  introSubtitle: string;
  goalSummary: string;
  effortLabel: string;
  estimatedMinutes: number;
  coachActions: LessonCoachAction[];
  steps: LessonStep[];
  nextHook: string;
  xpEarned: number;
  result: {
    completionLabel: string;
    title: string;
    summary: string;
    outputLabel: string;
  };
};

type LessonStepInput = Omit<
  LessonStep,
  "interactionType" | "successCriteria" | "outputKey"
> & {
  interactionType?: LessonInteractionType;
  successCriteria?: string;
  outputKey?: string;
};

type LessonConfig = Omit<
  LessonMock,
  | "coachActions"
  | "unitId"
  | "learningGoal"
  | "introTitle"
  | "introSubtitle"
  | "estimatedMinutes"
  | "nextHook"
  | "steps"
> & {
  unitId?: string;
  learningGoal?: string;
  introTitle?: string;
  introSubtitle?: string;
  estimatedMinutes?: number;
  nextHook?: string;
  steps: LessonStepInput[];
};

function createLessonStep(step: LessonStepInput): LessonStep {
  return {
    ...step,
    interactionType: step.interactionType ?? "guided_fill",
    successCriteria:
      step.successCriteria ??
      "Write a short response that clearly matches the prompt.",
    outputKey: step.outputKey ?? step.id,
  };
}

function deriveUnitId(courseId: CourseId, unitLabel: string) {
  const unitMatch = unitLabel.match(/Unit\s+(\d+)/i);

  if (!unitMatch) {
    return `${courseId}-unit`;
  }

  return `${courseId}-unit-${unitMatch[1]}`;
}

function deriveEstimatedMinutes(effortLabel: string) {
  const minuteMatch = effortLabel.match(/about\s+(\d+)\s+min/i);

  return minuteMatch ? Number(minuteMatch[1]) : 3;
}

function createAiEditingSteps(
  topicExample: string,
  styleExample: string,
  resultExample: string
): LessonStep[] {
  return [
    createLessonStep({
      id: "topic",
      shortTitle: "Describe your video topic",
      instruction: "Write one short sentence about what your video is about.",
      inputLabel: "Video topic",
      placeholder: topicExample,
      interactionType: "guided_fill",
      successCriteria: "Describe the video topic in one clear, simple sentence.",
      outputKey: "videoTopic",
      coach: {
        hint: "Name the topic in simple words so the edit goal stays easy to follow.",
        example: topicExample,
        checkEmpty: "Add the main video topic first so your edit plan has a starting point.",
        checkSuccess: "Nice. That topic gives your edit a clear direction.",
      },
    }),
    createLessonStep({
      id: "audience",
      shortTitle: "Describe your audience or style",
      instruction:
        "Say who the video is for or what tone and style you want it to have.",
      inputLabel: "Audience or style",
      placeholder: styleExample,
      interactionType: "guided_fill",
      successCriteria: "Name the intended audience or the tone in a short phrase.",
      outputKey: "audienceStyle",
      coach: {
        hint: "A few words like beginner-friendly, fast, calm, or creator style is enough.",
        example: styleExample,
        checkEmpty: "Add a short audience or style note so the AI knows how the edit should feel.",
        checkSuccess: "Great. That style note helps shape the pacing and tone.",
      },
    }),
    createLessonStep({
      id: "result",
      shortTitle: "Describe the final result you want",
      instruction:
        "Explain what you want the final edited result to feel or look like.",
      inputLabel: "Final result",
      placeholder: resultExample,
      interactionType: "rewrite",
      successCriteria: "Describe the finished outcome in one clear, useful sentence.",
      outputKey: "finalResult",
      coach: {
        hint: "Focus on the outcome: clearer, brighter, cleaner, more polished, or easier to understand.",
        example: resultExample,
        checkEmpty: "Describe the final editing outcome before you finish this lesson.",
        checkSuccess: "Strong finish. You described a clear editing result.",
      },
    }),
  ];
}

function createVibeCodingSteps(
  appIdeaExample: string,
  audienceExample: string,
  resultExample: string
): LessonStep[] {
  return [
    createLessonStep({
      id: "topic",
      shortTitle: "Describe your tiny app idea",
      instruction: "Write one short sentence about what you want to build.",
      inputLabel: "App idea",
      placeholder: appIdeaExample,
      interactionType: "guided_fill",
      successCriteria: "State one small app idea that sounds specific and buildable.",
      outputKey: "appIdea",
      coach: {
        hint: "Keep it small and concrete, like one page, one tool, or one fun helper.",
        example: appIdeaExample,
        checkEmpty: "Add your app idea first so the build prompt has a clear target.",
        checkSuccess: "Nice. That feels small enough to ship and clear enough to prompt.",
      },
    }),
    createLessonStep({
      id: "audience",
      shortTitle: "Describe the user vibe or style",
      instruction:
        "Say who the app is for or what kind of feel the experience should have.",
      inputLabel: "User vibe or style",
      placeholder: audienceExample,
      interactionType: "guided_fill",
      successCriteria: "Describe the user or app vibe in a short, memorable phrase.",
      outputKey: "userVibe",
      coach: {
        hint: "Use simple words like cozy, playful, fast, focused, or for beginners.",
        example: audienceExample,
        checkEmpty: "Add a user or style note so the build feels more intentional.",
        checkSuccess: "Great. That gives the product a distinct vibe.",
      },
    }),
    createLessonStep({
      id: "result",
      shortTitle: "Describe the shipped result",
      instruction:
        "Explain what you want the finished project to do or feel like when it works.",
      inputLabel: "Finished result",
      placeholder: resultExample,
      interactionType: "rewrite",
      successCriteria: "Describe the shipped outcome so success is easy to picture.",
      outputKey: "shippedResult",
      coach: {
        hint: "Mention the outcome: faster planning, easier sharing, cleaner focus, or a fun first demo.",
        example: resultExample,
        checkEmpty: "Describe what success looks like before you finish this build lesson.",
        checkSuccess: "Strong. You described a clear shipped result.",
      },
    }),
  ];
}

function createVibeCodingLesson1Steps(): LessonStep[] {
  return [
    createLessonStep({
      id: "review-small-build",
      shortTitle: "Start small so you can ship",
      instruction:
        "A strong first AI project is small, clear, useful, and easy to describe in one sentence.",
      inputLabel: "",
      placeholder: "",
      interactionType: "review_card",
      successCriteria:
        "Understand that the best first AI project should feel small, clear, useful, and easy to explain.",
      outputKey: "smallBuildMindset",
      coach: {
        hint: "Look for one tiny app with one clear job, not a big product with many moving parts.",
        example:
          "A tiny page that turns your energy level into one study playlist is a strong first build.",
        checkEmpty:
          "Read the idea card, then continue when the concept feels clear.",
        checkSuccess:
          "Nice. You are starting from a build size that is much easier to finish.",
      },
    }),
    createLessonStep({
      id: "choose-best-tiny-idea",
      shortTitle: "Choose the best tiny build idea",
      instruction: "Which idea is best for a first tiny app?",
      inputLabel: "",
      placeholder: "",
      interactionType: "single_choice",
      successCriteria:
        "Pick the option that feels small, useful, and realistic for a first AI-built project.",
      outputKey: "bestTinyIdea",
      choiceOptions: [
        {
          id: "A",
          label: "Build a full social media platform for students",
        },
        {
          id: "B",
          label: "Build an AI mood-based playlist picker",
        },
        {
          id: "C",
          label: "Build the next Amazon for local stores",
        },
        {
          id: "D",
          label: "Build a multiplayer 3D open-world game",
        },
      ],
      correctChoiceId: "B",
      choiceFeedback: {
        A: "Too large. A full social platform has too many moving parts for a first tiny build.",
        B: "Nice pick. It is small, useful, and easy to explain in one clear sentence.",
        C: "Too broad. A marketplace is much bigger than a first focused AI project.",
        D: "Too ambitious. A multiplayer 3D world is far beyond a tiny first app.",
      },
      coach: {
        hint: "Pick the idea that does one useful job and feels easy to explain in one sentence.",
        example:
          "A tiny app that suggests one lunch spot based on your mood is a good first build.",
        checkEmpty: "Pick the idea that feels tiny, clear, and realistic to ship first.",
        checkSuccess:
          "Nice choice. A mood-based playlist picker is focused enough for a first build.",
      },
    }),
    createLessonStep({
      id: "finish-tiny-app-sentence",
      shortTitle: "Finish your tiny app sentence",
      instruction: 'Complete this sentence: "My tiny app helps users ______."',
      inputLabel: "Finish the sentence",
      placeholder: "pick a study playlist fast when they need a mood match",
      interactionType: "guided_fill",
      guidedFillPrefix: "My tiny app helps users",
      guidedFillSuffix: ".",
      successCriteria:
        "Write one short phrase with one clear user action and one result.",
      outputKey: "tinyAppOutcome",
      coach: {
        hint: "Use one user action and one result, like choose faster, plan faster, or focus faster.",
        example: "pick the right playlist faster when they need to study",
        checkEmpty: "Finish the sentence with one clear user action and one result.",
        checkSuccess:
          "Nice. That sentence makes the app outcome easy to understand.",
      },
    }),
  ];
}

function createAiAvatarSteps(
  roleExample: string,
  styleExample: string,
  resultExample: string
): LessonStep[] {
  return [
    createLessonStep({
      id: "topic",
      shortTitle: "Describe your avatar role",
      instruction:
        "Write one short sentence about who your avatar is or what it helps with.",
      inputLabel: "Avatar role",
      placeholder: roleExample,
      interactionType: "guided_fill",
      successCriteria: "Describe the avatar role in one simple, concrete sentence.",
      outputKey: "avatarRole",
      coach: {
        hint: "Think of a simple role like tutor, host, coach, guide, or storyteller.",
        example: roleExample,
        checkEmpty: "Add the avatar role first so the character feels grounded.",
        checkSuccess: "Nice. That gives your avatar a clear purpose.",
      },
    }),
    createLessonStep({
      id: "audience",
      shortTitle: "Describe the voice or audience",
      instruction:
        "Say who the avatar talks to or what tone and personality it should use.",
      inputLabel: "Voice or audience",
      placeholder: styleExample,
      interactionType: "guided_fill",
      successCriteria: "Describe the voice or audience in a short, useful phrase.",
      outputKey: "voiceAudience",
      coach: {
        hint: "A short note like warm, expert, playful, calm, or for beginners works well.",
        example: styleExample,
        checkEmpty: "Add the tone or audience so the avatar voice feels more consistent.",
        checkSuccess: "Great. That voice note makes the avatar easier to imagine.",
      },
    }),
    createLessonStep({
      id: "result",
      shortTitle: "Describe the final avatar result",
      instruction:
        "Explain what you want people to feel or understand after seeing the avatar output.",
      inputLabel: "Final avatar result",
      placeholder: resultExample,
      interactionType: "rewrite",
      successCriteria: "Describe the final avatar outcome so the value feels clear.",
      outputKey: "avatarOutcome",
      coach: {
        hint: "Focus on the outcome: more trust, clearer teaching, better onboarding, or a stronger brand feel.",
        example: resultExample,
        checkEmpty: "Describe the final avatar outcome before you finish this lesson.",
        checkSuccess: "Strong finish. You defined a clear avatar outcome.",
      },
    }),
  ];
}

function createLesson(config: LessonConfig): LessonMock {
  const estimatedMinutes =
    config.estimatedMinutes ?? deriveEstimatedMinutes(config.effortLabel);

  return {
    ...config,
    unitId: config.unitId ?? deriveUnitId(config.courseId, config.unitLabel),
    learningGoal: config.learningGoal ?? config.goalSummary,
    introTitle: config.introTitle ?? config.title,
    introSubtitle: config.introSubtitle ?? config.goalSummary,
    estimatedMinutes,
    coachActions: ["hint", "example", "check"],
    steps: config.steps.map((step) => createLessonStep(step)),
    nextHook:
      config.nextHook ??
      `Finish this lesson to keep moving through ${config.unitLabel}.`,
  };
}

const lessons: Record<string, LessonMock> = {
  n1: createLesson({
    id: "n1",
    courseId: "ai-editing",
    title: "Spot the goal of an AI tool",
    unitLabel: "Unit 1 / Lesson 1",
    goalSummary: "Learn to describe a simple edit goal so an AI tool gets clearer direction.",
    effortLabel: "3 short steps • about 2 min",
    steps: createAiEditingSteps(
      "My video is a short intro about my study routine.",
      "It should feel friendly and beginner-friendly.",
      "I want the final video to feel clear, tidy, and easy to watch."
    ),
    xpEarned: 8,
    result: {
      completionLabel: "Clip Idea Ready",
      title: "You picked a usable first clip idea",
      summary:
        "Nice start. Next you will choose a stronger opening hook so the clip grabs attention faster.",
      outputLabel: "Edit Brief",
    },
  }),
  n2: createLesson({
    id: "n2",
    courseId: "ai-editing",
    title: "Describe a simple edit",
    unitLabel: "Unit 1 / Lesson 2",
    goalSummary: "Practice turning a rough editing idea into a cleaner, more usable brief.",
    effortLabel: "3 short steps • about 2 min",
    steps: createAiEditingSteps(
      "My video explains one simple phone editing tip.",
      "The style should feel quick, practical, and social-media friendly.",
      "I want the final clip to feel cleaner and more polished."
    ),
    xpEarned: 10,
    result: {
      completionLabel: "Edit Plan Saved",
      title: "Your AI edit direction is clearer",
      summary: "You turned a loose editing idea into a short, usable creative brief.",
      outputLabel: "Edit Plan",
    },
  }),
  n3: createLesson({
    id: "n3",
    courseId: "ai-editing",
    title: "Describe your first AI edit",
    unitLabel: "Unit 1 / Lesson 3",
    goalSummary: "Build a beginner-friendly edit brief with topic, tone, and final outcome.",
    effortLabel: "3 short steps • about 3 min",
    steps: createAiEditingSteps(
      "My video is a short tutorial about removing background noise.",
      "The style should feel calm, clear, and beginner-friendly.",
      "I want the final result to sound cleaner and easier to understand."
    ),
    xpEarned: 12,
    result: {
      completionLabel: "Lesson Complete",
      title: "Your first AI edit brief is ready",
      summary: "You described the topic, tone, and finished result for a cleaner video edit.",
      outputLabel: "Editing Output Preview",
    },
  }),
  n6: createLesson({
    id: "n6",
    courseId: "ai-editing",
    title: "Write a better AI prompt",
    unitLabel: "Unit 1 / Lesson 4",
    goalSummary: "Tighten your edit prompt so an AI tool can follow it more consistently.",
    effortLabel: "3 short steps • about 3 min",
    steps: createAiEditingSteps(
      "My video is a quick product demo for a small online shop.",
      "The style should feel bright, clean, and trustworthy.",
      "I want the final result to look sharper and more professional."
    ),
    xpEarned: 15,
    result: {
      completionLabel: "Prompt Upgrade Ready",
      title: "Your editing prompt is stronger",
      summary: "You built a tighter edit brief that is easier for an AI tool to follow.",
      outputLabel: "Prompt Preview",
    },
  }),
  vc1: createLesson({
    id: "vc1",
    courseId: "vibe-coding",
    title: "Pick a tiny build idea",
    unitLabel: "Unit 1 / Lesson 1",
    learningGoal:
      "Choose a tiny app idea that feels realistic for a first AI-built project.",
    introTitle: "Pick one tiny build worth shipping",
    introSubtitle:
      "Start with one small app idea that feels clear, exciting, and realistic to finish with AI help.",
    goalSummary:
      "Choose a tiny app idea that feels realistic for a first AI-built project.",
    effortLabel: "3 short steps • about 2 min",
    estimatedMinutes: 2,
    nextHook:
      "Next: cut your idea down to the 3 features that matter most.",
    steps: createVibeCodingLesson1Steps(),
    xpEarned: 9,
    result: {
      completionLabel: "Build Idea Ready",
      title: "Your tiny project brief is ready",
      summary: "You turned a rough coding idea into a clearer product direction.",
      outputLabel: "Build Brief",
    },
  }),
  vc2: createLesson({
    id: "vc2",
    courseId: "vibe-coding",
    title: "Shape your first vibe-coded app",
    unitLabel: "Unit 1 / Lesson 2",
    goalSummary: "Define the user vibe and shipped outcome for a tiny coded app concept.",
    effortLabel: "3 short steps • about 3 min",
    steps: createVibeCodingSteps(
      "I want to build a one-page study sprint timer with AI pep talk text.",
      "It should feel motivating, soft, and beginner-friendly.",
      "I want the final app to feel polished enough to share with friends."
    ),
    xpEarned: 12,
    result: {
      completionLabel: "Build Flow Complete",
      title: "Your app concept feels more shippable",
      summary: "You described the idea, the user vibe, and the end result for a tiny coded project.",
      outputLabel: "Project Output",
    },
  }),
  vc4: createLesson({
    id: "vc4",
    courseId: "vibe-coding",
    title: "Plan a tiny launch demo",
    unitLabel: "Unit 1 / Lesson 3",
    goalSummary: "Write a lightweight launch brief for a tiny app that feels demo-ready.",
    effortLabel: "3 short steps • about 3 min",
    steps: createVibeCodingSteps(
      "I want to build a tiny landing page for an AI study buddy.",
      "It should feel bold, simple, and creator-made.",
      "I want the final page to feel launchable in one short weekend."
    ),
    xpEarned: 14,
    result: {
      completionLabel: "Launch Plan Ready",
      title: "Your launch brief is in place",
      summary: "You framed a small, clear build that feels ready for a first demo.",
      outputLabel: "Launch Brief",
    },
  }),
  aa1: createLesson({
    id: "aa1",
    courseId: "ai-avatar",
    title: "Choose your avatar role",
    unitLabel: "Unit 1 / Lesson 1",
    goalSummary: "Pick a clear role and outcome for your first AI avatar concept.",
    effortLabel: "3 short steps • about 2 min",
    steps: createAiAvatarSteps(
      "My avatar is a friendly guide that explains beginner AI tools.",
      "It should sound warm, calm, and easy for new learners to trust.",
      "I want the final avatar to make AI feel less scary and more useful."
    ),
    xpEarned: 10,
    result: {
      completionLabel: "Avatar Brief Ready",
      title: "Your avatar concept is starting to click",
      summary: "You defined the role, voice, and outcome for your first avatar experience.",
      outputLabel: "Avatar Brief",
    },
  }),
  aa3: createLesson({
    id: "aa3",
    courseId: "ai-avatar",
    title: "Design your avatar voice",
    unitLabel: "Unit 1 / Lesson 2",
    goalSummary: "Clarify the audience, tone, and personality for a more believable avatar.",
    effortLabel: "3 short steps • about 3 min",
    steps: createAiAvatarSteps(
      "My avatar is a product host that welcomes new users into an app.",
      "It should sound upbeat, clear, and confident without feeling salesy.",
      "I want the final avatar to make onboarding feel smooth and personal."
    ),
    xpEarned: 13,
    result: {
      completionLabel: "Voice Direction Ready",
      title: "Your avatar voice feels more defined",
      summary: "You shaped a clearer personality and outcome for a polished avatar experience.",
      outputLabel: "Voice Preview",
    },
  }),
  aa4: createLesson({
    id: "aa4",
    courseId: "ai-avatar",
    title: "Plan your first avatar output",
    unitLabel: "Unit 1 / Lesson 3",
    goalSummary: "Describe the final avatar output so the experience feels useful and polished.",
    effortLabel: "3 short steps • about 3 min",
    steps: createAiAvatarSteps(
      "My avatar is a creator coach that explains how to start a content workflow.",
      "It should feel energetic, encouraging, and easy to follow.",
      "I want the final avatar output to feel inspiring and action-oriented."
    ),
    xpEarned: 15,
    result: {
      completionLabel: "Output Plan Complete",
      title: "Your avatar project feels ready to present",
      summary: "You described a full avatar concept that feels clearer, stronger, and more useful.",
      outputLabel: "Avatar Output Preview",
    },
  }),
};

export function getLessonMockData(lessonId: string) {
  return lessons[lessonId];
}

export function hasLessonMockData(lessonId: string) {
  return Boolean(lessons[lessonId]);
}
