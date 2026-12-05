import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

export const metadata: Metadata = { title: "Privacy & child safety" };

const sections = [
  {
    h: "What we collect",
    p: [
      "For grown-ups: an email address and password, to sign in.",
      "For each child: a nickname, a picture choice (from our set of animals), a learning level, and the activities they play with their stars, tries and time spent.",
    ],
  },
  {
    h: "What we never collect",
    p: ["Full names, dates of birth, schools, precise locations, photos, or any medical information or diagnosis. LearnAble does not ask whether a child has a learning difficulty."],
  },
  {
    h: "Who can see it",
    p: [
      "Only the grown-up account that created a child's profile. Our database enforces this: one account can never read another account's children or progress. Profiles are never public, and there are no leaderboards or comparisons between children.",
    ],
  },
  { h: "No advertising or tracking", p: ["LearnAble has no adverts and no behavioural tracking of children."] },
  {
    h: "Your control",
    p: ["You can change a child's level and activities at any time, and delete a profile with all its progress and badges from its settings page. Deletion is immediate and permanent."],
  },
  {
    h: "What progress means",
    p: [
      "Stars, badges and “needs more practice” notes describe how an activity went. They are not an assessment of a child's abilities and must not be used as one. If you have concerns about a child's learning, please talk to their teacher or a qualified professional.",
    ],
  },
];

export default function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Link href="/" aria-label="LearnAble home"><Logo size="sm" /></Link>
      <h1 className="mt-10 text-4xl font-black">Privacy & child safety</h1>
      <p className="mt-2 text-lg text-muted">We collect as little as possible, and only to make learning work.</p>
      {sections.map((s) => (
        <section key={s.h} className="mt-8">
          <h2 className="text-2xl font-black">{s.h}</h2>
          {s.p.map((t) => <p key={t} className="mt-2">{t}</p>)}
        </section>
      ))}
      <p className="mt-10 rounded-2xl bg-sun-soft p-4 text-base">
        This MVP is being tested with a small group of families and educators. Before public launch, the service will be reviewed against Nigeria's Data Protection Act and the rules of every market it serves.
      </p>
    </div>
  );
}
