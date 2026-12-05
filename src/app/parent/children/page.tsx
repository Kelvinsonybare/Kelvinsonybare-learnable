import type { Metadata } from "next";
import { NewChildForm } from "./NewChildForm";

export const metadata: Metadata = { title: "Add a child" };

export default async function ChildrenPage({ searchParams }: { searchParams: Promise<{ new?: string }> }) {
  const { new: isNew } = await searchParams;
  return (
    <div className="mx-auto max-w-3xl">
      {isNew && <p role="status" className="mb-6 rounded-2xl bg-green-soft px-4 py-3 text-green-deep">Your account is ready. Now create a profile for your child.</p>}
      <h1 className="text-3xl font-black md:text-4xl">Add a child</h1>
      <p className="mt-1 text-muted">We only ask for what we need. No full names, birthdays, schools or diagnoses.</p>
      <div className="mt-8 rounded-[var(--radius-card)] bg-surface p-6 shadow-[var(--shadow-soft)] sm:p-8"><NewChildForm /></div>
    </div>
  );
}
