"use client";
import { useState } from "react";

export default function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="btn-secondary"
      onClick={() => {
        navigator.clipboard?.writeText(email).catch(() => {});
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
    >
      <span className="material-symbols-outlined text-title-md" aria-hidden="true">content_copy</span>
      <span className="font-body text-label-lg">{copied ? "Email Disalin!" : "Salin Email"}</span>
    </button>
  );
}
