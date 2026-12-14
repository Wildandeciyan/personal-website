"use client";
import { useActionState } from "react";
import { login } from "@/app/admin/actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <form action={action} className="flex flex-col gap-gutter-md">
      <label className="flex flex-col gap-gutter-xs font-label text-label-md text-on-surface-variant">
        Email
        <input name="email" type="email" required autoComplete="email" className="field" />
      </label>
      <label className="flex flex-col gap-gutter-xs font-label text-label-md text-on-surface-variant">
        Password
        <input name="password" type="password" required autoComplete="current-password" className="field" />
      </label>
      {state?.error && <p role="alert" className="font-body text-body-md text-error">{state.error}</p>}
      <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">
        <span className="font-body text-label-lg">{pending ? "Signing in…" : "Sign in"}</span>
      </button>
    </form>
  );
}
