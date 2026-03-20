export const mockSuperData = {
  currentPlan: {
    name: "Free",
    priceLabel: "$0 / month",
    description:
      "A light daily learning plan with limited energy and limited AI Coach help.",
  },
  superPlan: {
    name: "Super",
    priceLabel: "$12 / month",
    description:
      "Unlock more learning time, more AI Coach support, and a smoother path through lessons.",
  },
  comparison: [
    {
      label: "Daily energy",
      free: "25 energy per day",
      super: "60 energy per day",
    },
    {
      label: "AI Coach help",
      free: "3 coach actions per day",
      super: "Unlimited coach checks, hints, and examples",
    },
    {
      label: "Premium support",
      free: "Standard lesson flow",
      super: "Priority learning support and deeper practice",
    },
  ],
  coachUsage: {
    title: "AI Coach support",
    free: "Free learners get 3 AI Coach actions per day for hints, examples, and checks during lessons.",
    super:
      "Super learners get unlimited mock AI Coach usage for premium learning support across more practice sessions.",
  },
  ctaTitle: "Upgrade for more guided learning",
  ctaBody:
    "Super is best for learners who want more energy, more AI Coach support, and fewer interruptions while building AI skills.",
  ctaPrimary: "See Super Benefits",
  ctaSecondary: "Keep Learning Free",
};
