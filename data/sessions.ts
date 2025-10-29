export type Session = {
  id: string;
  title: string;
  duration: string;
  focus: "Calm" | "Focus" | "Sleep" | "Energy" | "Reflection";
  level: "Beginner" | "Intermediate" | "Advanced";
  gradient: string;
  description: string;
  tags: string[];
};

export const sessions: Session[] = [
  {
    id: "sunrise-breath",
    title: "Sunrise Breath",
    duration: "10 min",
    focus: "Calm",
    level: "Beginner",
    gradient: "linear-gradient(140deg, #ffd1a6 0%, #ff8fb7 100%)",
    description: "Ease into your morning with gentle breathing and intention setting.",
    tags: ["Morning", "Breathwork"],
  },
  {
    id: "focus-flow",
    title: "Focus Flow",
    duration: "15 min",
    focus: "Focus",
    level: "Intermediate",
    gradient: "linear-gradient(140deg, #89f7fe 0%, #66a6ff 100%)",
    description: "Anchor your attention with a structured body scan and mantra repetition.",
    tags: ["Productivity", "Mantra"],
  },
  {
    id: "lunar-drift",
    title: "Lunar Drift",
    duration: "20 min",
    focus: "Sleep",
    level: "Beginner",
    gradient: "linear-gradient(140deg, #d0c1ff 0%, #6c73ff 100%)",
    description: "Release the day and invite deep rest through a soothing visualization.",
    tags: ["Evening", "Visualization"],
  },
  {
    id: "radiant-pulse",
    title: "Radiant Pulse",
    duration: "12 min",
    focus: "Energy",
    level: "Intermediate",
    gradient: "linear-gradient(140deg, #ffe985 0%, #fd7eb9 100%)",
    description: "Awaken your senses with rhythmic breathing and energizing affirmations.",
    tags: ["Midday", "Breathwork"],
  },
  {
    id: "deep-reflect",
    title: "Deep Reflect",
    duration: "18 min",
    focus: "Reflection",
    level: "Advanced",
    gradient: "linear-gradient(140deg, #9be7ff 0%, #57b1ff 100%)",
    description: "Guided journaling prompts to integrate your practice and set intentions.",
    tags: ["Journal", "Mindfulness"],
  },
];

export const focusPalette: Record<Session["focus"], { background: string; text: string }> = {
  Calm: { background: "rgba(91, 107, 255, 0.12)", text: "#5b6bff" },
  Focus: { background: "rgba(19, 69, 230, 0.12)", text: "#2a52ff" },
  Sleep: { background: "rgba(123, 94, 255, 0.12)", text: "#6c73ff" },
  Energy: { background: "rgba(255, 164, 91, 0.16)", text: "#ff7a45" },
  Reflection: { background: "rgba(46, 182, 221, 0.12)", text: "#2eb6dd" },
};
