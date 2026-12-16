
const ACTIVITY_LIBRARY = [
  {
    id: "breathing-01",
    title: "Take a deep breath",
    description: "Take a quiet moment to slow down and breathe.",
    category: "mindfulness",
    duration: 2,
  },
  {
    id: "sound-01",
    title: "Listen to nature",
    description: "Spend a moment listening to calming sounds.",
    category: "relaxation",
    duration: 5,
  },
  {
    id: "movement-01",
    title: "Stretch a little",
    description: "Give yourself a gentle movement break.",
    category: "movement",
    duration: 5,
  },
  {
    id: "reflection-01",
    title: "Reflect on today",
    description: "Notice one small thing you appreciated today.",
    category: "reflection",
    duration: 3,
  },
  {
    id: "selfcare-01",
    title: "Take a water break",
    description: "Get a glass of water and take a little pause.",
    category: "self-care",
    duration: 2,
  },
];

export function generateActivities(preferences) {
  const categories = preferences?.preferredCategories ?? [];

  const availableTime = preferences?.availableTime ?? 10;

  const selected = ACTIVITY_LIBRARY.filter(
    (activity) =>
      categories.includes(activity.category) &&
      activity.duration <= availableTime
  );

  const recommendations = selected.length
    ? selected
    : ACTIVITY_LIBRARY.filter(
        (activity) => activity.duration <= availableTime
      );

  return recommendations.map((activity) => ({
    ...activity,
    completed: false,
    reason: "Suggested based on your preferences.",
  }));
}
