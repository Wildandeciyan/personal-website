import { requireAdmin } from "@/lib/admin-auth";
import { settingsConfig } from "@/lib/admin-config";
import { saveSettings } from "@/app/admin/actions";
import EntityForm from "@/components/admin/EntityForm";
import { defaultSettings } from "@/lib/data";

export default async function SettingsPage() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();

  // Prefill with saved values; empty ones fall back to the defaults.
  const values: Record<string, unknown> = { ...defaultSettings };
  if (data) for (const [k, v] of Object.entries(data)) if (v !== null && v !== "") values[k] = v;

  return (
    <div className="flex flex-col gap-gutter-xl">
      <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">Site Settings</h1>
      {error ? (
        <p role="alert" className="font-body text-body-md text-error max-w-2xl">
          The settings table is not ready ({error.message}). Re-run <code>supabase/schema.sql</code> in the Supabase SQL Editor, then reload this page.
        </p>
      ) : (
        <EntityForm cfg={settingsConfig} values={values} formAction={saveSettings} />
      )}
    </div>
  );
}
