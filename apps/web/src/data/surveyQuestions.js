
export const SURVEY_QUESTIONS = [
  {
    id: "availableTime",
    title: "How much time do you usually have to unwind?",
    description: "Choose the amount of time that feels comfortable.",
    type: "single",
    options: [
      { label: "5 minutes", value: 5 },
      { label: "10 minutes", value: 10 },
      { label: "15 minutes", value: 15 },
      { label: "20 minutes or more", value: 20 },
    ],
  },
  {
    id: "preferredCategories",
    title: "What would you enjoy doing?",
    description: "You can choose more than one.",
    type: "multiple",
    options: [
      { label: "Breathing exercises", value: "mindfulness" },
      { label: "Listening to sounds", value: "relaxation" },
      { label: "Light movement", value: "movement" },
      { label: "Writing and reflection", value: "reflection" },
      { label: "Taking care of myself", value: "self-care" },
    ],
  },
  {
    id: "preferredExperience",
    title: "What kind of atmosphere do you prefer?",
    description: "Choose the atmosphere that feels right for you.",
    type: "single",
    options: [
      { label: "Quiet and peaceful", value: "quiet" },
      { label: "Warm and cozy", value: "cozy" },
      { label: "Playful and light", value: "playful" },
      { label: "Guided and structured", value: "guided" },
    ],
  },
];
