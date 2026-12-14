"use server";

import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { adminTables, settingsConfig, type TableConfig } from "@/lib/admin-config";
import { requireAdmin } from "@/lib/admin-auth";
import { createClient } from "@/lib/supabase/server";

export async function login(_prev: { error?: string } | undefined, formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase();
  if (adminEmail && email.toLowerCase() !== adminEmail) return { error: "Incorrect email or password." };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "Incorrect email or password." };
  redirect("/admin");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

const MAX_IMAGE = 4 * 1024 * 1024;

type FormState = { error?: string; ok?: string } | undefined;

/** Membaca form sesuai konfigurasi, mengunggah gambar bila ada, lalu mengembalikan baris siap simpan. */
async function buildRow(
  cfg: TableConfig,
  formData: FormData,
  supabase: Awaited<ReturnType<typeof requireAdmin>>["supabase"],
): Promise<{ row: Record<string, unknown> } | { error: string }> {
  const row: Record<string, unknown> = {};
  for (const f of cfg.fields) {
    const raw = formData.get(f.name);
    switch (f.type) {
      case "checkbox":
        row[f.name] = raw === "on";
        break;
      case "number":
        row[f.name] = raw === null || raw === "" ? 0 : Number(raw);
        break;
      case "lines":
        row[f.name] = String(raw ?? "").split("\n").map((s) => s.trim()).filter(Boolean);
        break;
      default: {
        const v = String(raw ?? "").trim();
        if (f.required && v === "") return { error: `${f.label} is required.` };
        row[f.name] = v === "" && !f.required ? (f.type === "image" || f.name === "place" ? null : "") : v;
      }
    }

    if (f.type === "image") {
      const file = formData.get(`file__${f.name}`);
      if (file instanceof File && file.size > 0) {
        if (!file.type.startsWith("image/")) return { error: "The file must be an image." };
        if (file.size > MAX_IMAGE) return { error: "Image size must be 4 MB or less." };
        const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
        const path = `${randomUUID()}.${ext}`;
        const { error: upErr } = await supabase.storage.from("project-images").upload(path, file, { contentType: file.type });
        if (upErr) return { error: `Image upload failed: ${upErr.message}` };
        row[f.name] = supabase.storage.from("project-images").getPublicUrl(path).data.publicUrl;
      }
    }
  }
  return { row };
}

export async function save(table: string, id: string, _prev: FormState, formData: FormData): Promise<FormState> {
  const cfg = adminTables[table];
  if (!cfg) return { error: "Unknown table." };
  const { supabase } = await requireAdmin();

  const built = await buildRow(cfg, formData, supabase);
  if ("error" in built) return built;

  const { error } =
    id === "new"
      ? await supabase.from(cfg.table).insert(built.row)
      : await supabase.from(cfg.table).update(built.row).eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/");
  revalidatePath(`/admin/${table}`);
  redirect(`/admin/${table}`);
}

export async function saveSettings(_prev: FormState, formData: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();
  const built = await buildRow(settingsConfig, formData, supabase);
  if ("error" in built) return built;

  const { error } = await supabase
    .from("site_settings")
    .upsert({ id: 1, ...built.row, updated_at: new Date().toISOString() });
  if (error) return { error: error.message };

  revalidatePath("/");
  return { ok: "Saved. The changes are now live on the website." };
}

export async function remove(table: string, id: string) {
  if (!adminTables[table]) return;
  const { supabase } = await requireAdmin();
  await supabase.from(table).delete().eq("id", id);
  revalidatePath("/");
  revalidatePath(`/admin/${table}`);
  redirect(`/admin/${table}`);
}
