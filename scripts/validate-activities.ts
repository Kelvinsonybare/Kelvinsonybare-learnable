import { activities } from "../src/content/activities";
let errors = 0;
const ids = new Set<string>();
for (const a of activities) {
  if (ids.has(a.id)) { console.log("duplicate id", a.id); errors++; }
  ids.add(a.id);
  if (a.kind === "choice") a.questions.forEach((q, i) => {
    const optIds = q.options.map((o) => o.id);
    if (!optIds.includes(q.answer)) { console.log(a.id, i, "answer not in options", q.answer, optIds); errors++; }
    if (new Set(optIds).size !== optIds.length) { console.log(a.id, i, "duplicate option ids", optIds); errors++; }
  });
}
const by: Record<string, number> = {};
for (const a of activities) by[a.category] = (by[a.category] ?? 0) + 1;
console.log("activities:", activities.length, by, "errors:", errors);
process.exit(errors ? 1 : 0);
