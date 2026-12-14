"use client";
import Link from "next/link";
import { useActionState } from "react";
import type { TableConfig } from "@/lib/admin-config";

type FormState = { error?: string; ok?: string } | undefined;

export default function EntityForm({
  cfg,
  values,
  formAction,
  cancelHref,
}: {
  cfg: TableConfig;
  values: Record<string, unknown>;
  formAction: (prev: FormState, formData: FormData) => Promise<FormState>;
  cancelHref?: string;
}) {
  const [state, action, pending] = useActionState(formAction, undefined);

  return (
    <form action={action} encType="multipart/form-data" className="flex flex-col gap-gutter-lg max-w-2xl">
      {cfg.fields.map((f) => {
        const v = values[f.name] ?? f.default ?? "";
        const label = (
          <span className="font-label text-label-md text-on-surface-variant">
            {f.label}{f.required && <span className="text-error"> *</span>}
          </span>
        );
        const help = f.help && <span className="font-body text-label-md text-outline">{f.help}</span>;

        if (f.type === "checkbox")
          return (
            <label key={f.name} className="flex items-center gap-gutter-sm font-body text-body-md text-on-surface">
              <input type="checkbox" name={f.name} defaultChecked={Boolean(v)} className="w-5 h-5 accent-primary-container" />
              {f.label}
            </label>
          );

        return (
          <label key={f.name} className="flex flex-col gap-gutter-xs">
            {label}
            {f.type === "textarea" ? (
              <textarea name={f.name} defaultValue={String(v)} required={f.required} rows={4} className="field" />
            ) : f.type === "lines" ? (
              <textarea name={f.name} defaultValue={Array.isArray(v) ? v.join("\n") : String(v)} rows={8} className="field font-label" />
            ) : f.type === "select" ? (
              <select name={f.name} defaultValue={String(v)} required={f.required} className="field">
                {f.options?.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            ) : f.type === "image" ? (
              <div className="flex flex-col gap-gutter-sm">
                {typeof v === "string" && v && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={v} alt="Gambar saat ini" className="w-full max-w-xs aspect-video object-cover rounded-md border border-outline-variant" />
                )}
                <input name={f.name} type="url" defaultValue={String(v)} placeholder="https://…" className="field" />
                <input name={`file__${f.name}`} type="file" accept="image/*" className="font-body text-body-md text-on-surface-variant file:mr-3 file:rounded-full file:border-0 file:bg-secondary-container file:px-4 file:py-1.5 file:text-on-secondary-container" />
              </div>
            ) : (
              <input name={f.name} type={f.type === "number" ? "number" : "text"} defaultValue={String(v)} required={f.required} className="field" />
            )}
            {help}
          </label>
        );
      })}

      {state?.error && <p role="alert" className="font-body text-body-md text-error">{state.error}</p>}
      {state?.ok && <p role="status" className="font-body text-body-md text-success">{state.ok}</p>}

      <div className="flex items-center gap-gutter-md">
        <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">
          <span className="font-body text-label-lg">{pending ? "Menyimpan…" : "Simpan"}</span>
        </button>
        {cancelHref && (
          <Link href={cancelHref} className="btn-secondary">
            <span className="font-body text-label-lg">Batal</span>
          </Link>
        )}
      </div>
    </form>
  );
}
