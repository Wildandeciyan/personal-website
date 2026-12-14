"use server";

import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { adminTables } from "@/lib/admin-config";
import { requireAdmin } from "@/lib/admin-auth";
import { createClient } from "@/lib/supabase/server";

export async function login(_prev: { error?: string } | undefined, formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase();
  if (adminEmail && email.toLowerCase() !== adminEmail) return { error: "Email atau password salah." };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "Email atau password salah." };
  redirect("/admin");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

const MAX_IMAGE = 4 * 1024 * 1024;

export async function save(table: string, id: string, _prev: { error?: string } | undefined, formData: FormData) {
  const cfg = adminTables[table];
  if (!cfg) return { error: "Tabel tidak dikenal." };
  const { supabase } = await requireAdmin();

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
        row[f.name] = v === "" && !f.required ? (f.type === "image" || f.name === "place" ? null : "") : v;
        if (f.required && v === "") return { error: `${f.label} wajib diisi.` };
      }
    }
  }

  // Unggah gambar (jika ada) dan pakai URL publiknya.
  const file = formData.get("image_file");
  if (cfg.table === "projects" && file instanceof File && file.size > 0) {
    if (!file.type.startsWith("image/")) return { error: "File harus berupa gambar." };
    if (file.size > MAX_IMAGE) return { error: "Ukuran gambar maksimal 4 MB." };
    const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
    const path = `${randomUUID()}.${ext}`;
    const { error: upErr } = await supabase.storage.from("project-images").upload(path, file, { contentType: file.type });
    if (upErr) return { error: `Gagal mengunggah gambar: ${upErr.message}` };
    row.image_url = supabase.storage.from("project-images").getPublicUrl(path).data.publicUrl;
  }

  const { error } =
    id === "new"
      ? await supabase.from(cfg.table).insert(row)
      : await supabase.from(cfg.table).update(row).eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/");
  revalidatePath(`/admin/${table}`);
  redirect(`/admin/${table}`);
}

export async function remove(table: string, id: string) {
  if (!adminTables[table]) return;
  const { supabase } = await requireAdmin();
  await supabase.from(table).delete().eq("id", id);
  revalidatePath("/");
  revalidatePath(`/admin/${table}`);
  redirect(`/admin/${table}`);
}
