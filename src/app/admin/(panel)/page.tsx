import Link from "next/link";
import { adminTables } from "@/lib/admin-config";
import { requireAdmin } from "@/lib/admin-auth";

export default async function AdminHome() {
  const { supabase } = await requireAdmin();
  const counts = await Promise.all(
    Object.values(adminTables).map(async (t) => {
      const { count } = await supabase.from(t.table).select("*", { count: "exact", head: true });
      return [t.table, count ?? 0] as const;
    }),
  );
  const byTable = Object.fromEntries(counts);

  return (
    <div className="flex flex-col gap-gutter-xl">
      <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">Ringkasan</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg max-w-3xl">
        {Object.values(adminTables).map((t) => (
          <Link key={t.table} href={`/admin/${t.table}`} className="p-gutter-lg card hover:border-cyan-accent transition-colors flex items-center gap-gutter-md">
            <span className="w-11 h-11 icon-box">
              <span className="material-symbols-outlined text-headline-md text-cyan-accent" aria-hidden="true">{t.icon}</span>
            </span>
            <div className="flex flex-col">
              <span className="font-headline text-title-lg text-on-surface">{t.label}</span>
              <span className="font-label text-label-md text-outline">{byTable[t.table]} data</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
