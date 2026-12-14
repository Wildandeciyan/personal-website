import { createClient } from "@supabase/supabase-js";
import seed from "@/data/seed.json";
import type { Certification, Experience, PortfolioData, Project, SkillGroup } from "./types";

const withIds = <T,>(rows: unknown[], prefix: string) =>
  (rows as Record<string, unknown>[]).map((r, i) => ({ id: `${prefix}-${i}`, ...r })) as T[];

/** Data cadangan dari desain awal — dipakai bila Supabase belum disetel atau gagal dibaca. */
function fallback(): PortfolioData {
  return {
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
  const [p, e, c, s] = await Promise.all([
    db.from("projects").select("*").eq("published", true).order("sort_order"),
    db.from("experiences").select("*").order("sort_order"),
    db.from("certifications").select("*").eq("published", true).order("sort_order"),
    db.from("skill_groups").select("*").order("sort_order"),
  ]);

  if (p.error || e.error || c.error || s.error) {
    console.error("Supabase error, memakai data cadangan:", p.error ?? e.error ?? c.error ?? s.error);
    return fallback();
  }
  return {
    projects: p.data as Project[],
    experiences: e.data as Experience[],
    certifications: c.data as Certification[],
    skillGroups: s.data as SkillGroup[],
  };
}
