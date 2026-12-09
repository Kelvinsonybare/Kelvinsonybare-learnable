"use client";

import { useActionState } from "react";
import { updatePassword, type FormState } from "@/app/actions";
import { Button } from "@/components/ui/Button";
import { Field, FormMessage } from "@/components/ui/Field";

export function ResetForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(updatePassword, {});
  return (
    <form action={action} className="space-y-5" noValidate>
      <Field id="password" name="password" type="password" label="New password" hint="At least 8 characters." autoComplete="new-password" required minLength={8} />
      <Field id="confirm" name="confirm" type="password" label="Type it again" autoComplete="new-password" required minLength={8} />
      <FormMessage error={state.error} message={state.message} />
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Saving…" : "Save new password"}
      </Button>
    </form>
  );
}
