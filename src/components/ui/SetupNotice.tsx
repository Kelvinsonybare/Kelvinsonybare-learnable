import { Sunny } from "@/components/brand/Sunny";

/** Shown instead of account features until Supabase keys are configured. */
export function SetupNotice() {
  return (
    <div className="mx-auto max-w-xl rounded-[var(--radius-card)] border-2 border-dashed border-orange bg-surface p-8 text-center">
      <Sunny mood="think" className="mx-auto size-20" />
      <h1 className="mt-4 text-2xl font-extrabold">Almost ready</h1>
      <p className="mt-2 text-muted">
        LearnAble needs its Supabase database connected before accounts work. Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
        <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to the environment, then restart.
      </p>
    </div>
  );
}
