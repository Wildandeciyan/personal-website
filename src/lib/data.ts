import { createClient } from "@supabase/supabase-js";
import seed from "@/data/seed.json";
import { site } from "./site";
import type { Certification, Experience, PortfolioData, Project, SiteSettings, SkillGroup } from "./types";

const withIds = <T,>(rows: unknown[], prefix: string) =>
  (rows as Record<string, unknown>[]).map((r, i) => ({ id: `${prefix}-${i}`, ...r })) as T[];

/** Data cadangan dari desain awal — dipakai bila Supabase belum disetel atau gagal dibaca. */
export const defaultSettings: SiteSettings = {
  name: site.name,
  role: site.role,
  location: site.location,
  availability: site.availability,
  intro: site.intro,
  email: site.email,
  linkedin: site.linkedin,
  profile_image_url: null,
};

function fallback(): PortfolioData {
  return {
    settings: defaultSettings,
    projects: withIds<Project>(seed.projects, "p"),
    experiences: withIds<Experience>(seed.experiences, "e"),
    certifications: withIds<Certification>(seed.certifications, "c"),
    skillGroups: withIds<SkillGroup>(seed.skill_groups, "s"),
  };
}

export async function getPortfolioData(): Promise<PortfolioData> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return fallback();

  const db = createClient(url, key, { auth: { persistSession: false } });
  const [p, e, c, s, st] = await Promise.all([
    db.from("projects").select("*").eq("published", true).order("sort_order"),
    db.from("experiences").select("*").order("sort_order"),
    db.from("certifications").select("*").eq("published", true).order("sort_order"),
    db.from("skill_groups").select("*").order("sort_order"),
    db.from("site_settings").select("*").eq("id", 1).maybeSingle(),
  ]);

  if (p.error || e.error || c.error || s.error) {
    console.error("Supabase error, memakai data cadangan:", p.error ?? e.error ?? c.error ?? s.error);
    return fallback();
  }
  // Tabel pengaturan bisa saja belum dibuat/diisi: pakai nilai bawaan tanpa menggagalkan halaman.
  const settings: SiteSettings = { ...defaultSettings };
  if (!st.error && st.data) {
    for (const k of Object.keys(defaultSettings) as (keyof SiteSettings)[]) {
      const v = (st.data as Record<string, unknown>)[k];
      if (typeof v === "string" && v.trim() !== "") (settings[k] as string | null) = v;
    }
  }
  return {
    settings,
    projects: p.data as Project[],
    experiences: e.data as Experience[],
    certifications: c.data as Certification[],
    skillGroups: s.data as SkillGroup[],
  };
}
