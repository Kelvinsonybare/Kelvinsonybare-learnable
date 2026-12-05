import { activities, getActivity } from "@/content/activities";
import { CATEGORIES, CATEGORY_INFO, type Category } from "@/content/types";

export interface ProgressRow {
  activity_id: string;
  attempts: number;
  correct_answers: number;
  total_questions: number;
  times_completed: number;
  best_stars: number;
  seconds_spent: number;
  completed: boolean;
  last_completed_at: string | null;
}

/**
 * Stars reward participation first: finishing always earns at least one.
 * More stars when more answers were right on the first try.
 */
export function starsFor(total: number, attempts: number): 1 | 2 | 3 {
  if (total <= 0) return 1;
  const ratio = total / Math.max(attempts, total); // 1 when every answer was right first time
  if (ratio >= 0.9) return 3;
  if (ratio >= 0.6) return 2;
  return 1;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export const BADGES: Badge[] = [
  { id: "first-activity", name: "First steps", icon: "🌱", description: "Finished a first activity" },
  { id: "five-activities", name: "Growing", icon: "🌿", description: "Finished 5 different activities" },
  { id: "ten-activities", name: "Blooming", icon: "🌻", description: "Finished 10 different activities" },
  { id: "all-activities", name: "Sunshine", icon: "☀️", description: "Finished every activity" },
  { id: "three-stars", name: "Shining star", icon: "⭐", description: "Earned three stars" },
  { id: "keep-going", name: "Keep going", icon: "💪", description: "Played an activity again" },
  ...CATEGORIES.map((c) => ({
    id: `category-${c}`,
    name: `${CATEGORY_INFO[c].name} explorer`,
    icon: CATEGORY_INFO[c].icon,
    description: `Finished every ${CATEGORY_INFO[c].name.toLowerCase()} activity`,
  })),
];

export function badgeById(id: string): Badge | undefined {
  return BADGES.find((b) => b.id === id);
}

/** Badges a child qualifies for, given all their progress rows. */
export function qualifyingBadges(rows: ProgressRow[]): string[] {
  const done = new Set(rows.filter((r) => r.completed).map((r) => r.activity_id));
  const out: string[] = [];
  if (done.size >= 1) out.push("first-activity");
  if (done.size >= 5) out.push("five-activities");
  if (done.size >= 10) out.push("ten-activities");
  if (activities.every((a) => done.has(a.id))) out.push("all-activities");
  if (rows.some((r) => r.best_stars >= 3)) out.push("three-stars");
  if (rows.some((r) => r.times_completed >= 2)) out.push("keep-going");
  for (const c of CATEGORIES) {
    if (activities.filter((a) => a.category === c).every((a) => done.has(a.id))) out.push(`category-${c}`);
  }
  return out;
}

export interface SkillSummary {
  skill: string;
  category: Category;
  activities: number;
  accuracy: number; // 0..1, correct answers / attempts
  needsPractice: boolean;
}

/**
 * Turns raw progress into kind, non-diagnostic summaries for adults.
 * "Needs more practice" is a nudge about an activity, not an assessment.
 */
export function summariseSkills(rows: ProgressRow[]): SkillSummary[] {
  const bySkill = new Map<string, { category: Category; n: number; correct: number; attempts: number }>();
  for (const r of rows) {
    const a = getActivity(r.activity_id);
    if (!a || !r.completed) continue;
    const cur = bySkill.get(a.skill) ?? { category: a.category, n: 0, correct: 0, attempts: 0 };
    cur.n += 1;
    cur.correct += r.correct_answers;
    cur.attempts += Math.max(r.attempts, r.correct_answers);
    bySkill.set(a.skill, cur);
  }
  return [...bySkill.entries()].map(([skill, v]) => {
    const accuracy = v.attempts ? v.correct / v.attempts : 0;
    return { skill, category: v.category, activities: v.n, accuracy, needsPractice: accuracy < 0.6 };
  });
}

/** Suggests what to play next: assigned first, then unfinished at the child's level. */
export function suggestNext(level: number, assigned: string[], rows: ProgressRow[], count = 3): string[] {
  const done = new Set(rows.filter((r) => r.completed).map((r) => r.activity_id));
  const fromAssigned = assigned.filter((id) => getActivity(id) && !done.has(id));
  const atLevel = activities.filter((a) => a.level <= level && !done.has(a.id)).map((a) => a.id);
  const any = activities.filter((a) => !done.has(a.id)).map((a) => a.id);
  const pool = [...fromAssigned, ...atLevel, ...any, ...assigned, ...activities.map((a) => a.id)];
  return [...new Set(pool)].slice(0, count);
}
