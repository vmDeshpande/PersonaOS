import { QuestionDefinition } from "./question-types";

export const QUESTION_REGISTRY: Record<string, QuestionDefinition> = {
  goal: {
    field: "goal",

    title: "Who do you want to become?",

    description: "Tell PersonaOS about your long-term aspiration.",

    type: "text",

    placeholder: "AI Engineer, Doctor, Entrepreneur...",

    required: true,
  },

  currentLevel: {
    field: "currentLevel",

    title: "How would you describe your current experience level?",

    type: "single-choice",

    required: true,

    options: ["Beginner", "Intermediate", "Advanced"],
  },

  dailyHours: {
    field: "dailyHours",

    title: "How many hours can you realistically dedicate every day?",

    type: "number",

    required: true,

    min: 1,

    max: 16,
  },

  learningStyle: {
    field: "learningStyle",

    title: "How do you learn best?",

    type: "multi-choice",

    required: true,

    options: [
      "Videos",
      "Projects",
      "Books",
      "Articles",
      "Courses",
      "Mentorship",
      "Research Papers",
    ],
  },

  motivation: {
    field: "motivation",

    title: "Why do you want to achieve this goal?",

    type: "textarea",

    required: true,

    placeholder: "Career growth, curiosity, financial freedom...",
  },

  timeline: {
    field: "timeline",

    title: "When would you like to achieve this goal?",

    type: "text",

    required: true,

    placeholder: "6 months, 1 year, 3 years...",
  },

  strengths: {
    field: "strengths",

    title: "What do you think are your biggest strengths?",

    type: "textarea",

    required: false,
  },

  weaknesses: {
    field: "weaknesses",

    title: "What areas do you struggle with?",

    type: "textarea",

    required: false,
  },

  interests: {
    field: "interests",

    title: "Which topics genuinely excite you?",

    type: "textarea",

    required: false,
  },

  preferredResources: {
    field: "preferredResources",

    title: "Which resources do you enjoy learning from?",

    type: "multi-choice",

    required: false,

    options: [
      "YouTube",
      "Books",
      "Blogs",
      "Courses",
      "Podcasts",
      "GitHub",
      "Research Papers",
    ],
  },

  distractions: {
    field: "distractions",

    title: "What usually prevents you from staying consistent?",

    type: "textarea",

    required: false,
  },

  programmingLanguages: {
    field: "programmingLanguages",

    title: "Which programming languages are you comfortable with?",

    type: "multi-choice",

    required: true,

    options: [
      "Python",
      "JavaScript",
      "Java",
      "C++",
      "C",
      "Go",
      "Rust",
      "Other",
    ],
  },

  mathLevel: {
    field: "mathLevel",

    title: "How comfortable are you with Mathematics?",

    type: "single-choice",

    required: true,

    options: ["Very Weak", "Basic", "Intermediate", "Strong"],
  },

  preferredAIField: {
    field: "preferredAIField",

    title: "Which AI field interests you the most?",

    type: "single-choice",

    required: true,

    options: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "NLP",
      "Generative AI",
      "AI Research",
    ],
  },

  portfolioProjects: {
    field: "portfolioProjects",

    title: "Have you built any AI or programming projects before?",

    type: "single-choice",

    required: true,

    options: ["None", "1-2", "3-5", "More than 5"],
  },

  graduation: {
    field: "graduation",

    title: "What is your highest education level?",

    type: "single-choice",

    required: true,

    options: ["High School", "Graduate", "Post Graduate"],
  },

  optionalSubject: {
    field: "optionalSubject",

    title: "Have you decided your UPSC optional subject?",

    type: "text",

    required: true,
  },

  attempts: {
    field: "attempts",

    title: "How many UPSC attempts have you made?",

    type: "number",

    required: true,
  },

  newspaper: {
    field: "newspaper",

    title: "Which newspaper do you read regularly?",

    type: "text",

    required: false,
  },

  currentAffairs: {
    field: "currentAffairs",

    title: "How do you currently prepare Current Affairs?",

    type: "textarea",

    required: true,
  },
};
