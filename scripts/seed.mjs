// Mengisi database dengan konten awal dari desain: `npm run seed`
// Butuh SUPABASE_SERVICE_ROLE_KEY (hanya dipakai lokal, JANGAN di-commit / dipasang di Vercel).
import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";

for (const f of [".env.local", ".env"]) {
  try {
    for (const line of readFileSync(f, "utf8").split("\n")) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  } catch {}
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Isi NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY di .env.local dulu.");
  process.exit(1);
}

const seed = JSON.parse(readFileSync(new URL("../src/data/seed.json", import.meta.url), "utf8"));
const db = createClient(url, key, { auth: { persistSession: false } });

for (const [table, rows] of Object.entries(seed)) {
  const { count } = await db.from(table).select("*", { count: "exact", head: true });
  if (count) {
    console.log(`- ${table}: sudah berisi ${count} baris, dilewati`);
    continue;
  }
  const { error } = await db.from(table).insert(rows);
  if (error) {
    console.error(`x ${table}:`, error.message);
    process.exit(1);
  }
  console.log(`✓ ${table}: ${rows.length} baris`);
}
