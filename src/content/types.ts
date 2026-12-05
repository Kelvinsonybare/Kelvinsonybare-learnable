export const CATEGORIES = ["literacy", "numeracy", "memory", "everyday"] as const;
export type Category = (typeof CATEGORIES)[number];

/** 1 = first steps, 2 = growing, 3 = confident. Chosen by the adult, never by age. */
export type Level = 1 | 2 | 3;

export interface Option {
  id: string;
  /** Large text shown on the card (a letter, number or word). */
  label?: string;
  /** Picture shown on the card (rendered with the colour emoji font). */
  pic?: string;
  /** What is read aloud for this option and used as its accessible name. */
  say: string;
}

/** What the question shows above the answers. */
export interface Stimulus {
  pic?: string;
  /** Show `pic` this many times (counting). */
  count?: number;
  /** Big text, e.g. a letter or a sum like "2 + 1". */
  text?: string;
  /** A row of pictures with a gap at the end (sequences). */
  sequence?: string[];
}

export interface ChoiceQuestion {
  /** Short visible instruction, also read aloud. */
  prompt: string;
  show?: Stimulus;
  options: Option[];
  /** id of the correct option */
  answer: string;
  /** Said after a correct answer, e.g. "Apple starts with A." */
  explain: string;
  /** Gentle hint after a wrong answer. */
  hint?: string;
}

export interface Pair {
  pic: string;
  say: string;
}

interface Base {
  id: string;
  title: string;
  category: Category;
  level: Level;
  /** Skill practised, shown to adults in progress reports. */
  skill: string;
  /** Spoken + visible introduction. */
  intro: string;
  /** Picture used on the activity card. */
  icon: string;
}

export interface ChoiceActivity extends Base {
  kind: "choice";
  questions: ChoiceQuestion[];
}

export interface MemoryActivity extends Base {
  kind: "memory";
  pairs: Pair[];
}

export type Activity = ChoiceActivity | MemoryActivity;

export const CATEGORY_INFO: Record<Category, { name: string; icon: string; blurb: string; tint: string }> = {
  literacy: { name: "Letters & words", icon: "🔤", blurb: "Letters, sounds and first words", tint: "bg-orange-soft" },
  numeracy: { name: "Numbers", icon: "🔢", blurb: "Counting, numbers and simple sums", tint: "bg-sky-soft" },
  memory: { name: "Memory & matching", icon: "🧩", blurb: "Match, remember and spot patterns", tint: "bg-green-soft" },
  everyday: { name: "Everyday words", icon: "🌈", blurb: "Colours, shapes, animals and things", tint: "bg-sun-soft" },
};
