/** Friendly picture choices for a child profile (no photos are ever uploaded). */
export const AVATARS = [
  { id: "sunny", pic: "☀️", name: "Sunny" },
  { id: "lion", pic: "🦁", name: "Lion" },
  { id: "elephant", pic: "🐘", name: "Elephant" },
  { id: "giraffe", pic: "🦒", name: "Giraffe" },
  { id: "turtle", pic: "🐢", name: "Turtle" },
  { id: "rabbit", pic: "🐰", name: "Rabbit" },
  { id: "panda", pic: "🐼", name: "Panda" },
  { id: "frog", pic: "🐸", name: "Frog" },
] as const;

export function avatarPic(id: string): string {
  return AVATARS.find((a) => a.id === id)?.pic ?? "☀️";
}

export const LEVELS = [
  { value: 1, name: "First steps", description: "Short activities with lots of support" },
  { value: 2, name: "Growing", description: "A little more to think about" },
  { value: 3, name: "Confident", description: "Ready for a gentle challenge" },
] as const;
