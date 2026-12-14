import Link from "next/link";
import { notFound } from "next/navigation";
import { adminTables } from "@/lib/admin-config";
import { requireAdmin } from "@/lib/admin-auth";
import DeleteButton from "@/components/admin/DeleteButton";

export default async function ListPage({ params }: { params: Promise<{ table: string }> }) {
  const { table } = await params;
  const cfg = adminTables[table];
  if (!cfg) notFound();

  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from(cfg.table).select("*").order("sort_order");
  const rows = (data ?? []) as Record<string, unknown>[];

  return (
    <div className="flex flex-col gap-gutter-xl max-w-3xl">
      <div className="flex items-center justify-between gap-gutter-md">
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">{cfg.label}</h1>
        <Link href={`/admin/${cfg.table}/new`} className="btn-primary !px-gutter-lg">
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">add</span>
          <span className="font-body text-label-lg">Tambah</span>
        </Link>
      </div>

      {error && <p role="alert" className="font-body text-body-md text-error">Gagal memuat: {error.message}</p>}
      {!error && rows.length === 0 && (
        <p className="font-body text-body-md text-on-surface-variant">Belum ada data. Klik Tambah untuk membuat {cfg.singular} pertama.</p>
      )}

      <ul className="flex flex-col gap-gutter-md">
        {rows.map((r) => (
          <li key={String(r.id)} className="p-gutter-md card flex items-center justify-between gap-gutter-md">
            <Link href={`/admin/${cfg.table}/${r.id}`} className="flex-1 min-w-0 flex flex-col">
              <span className="font-headline text-title-md text-on-surface truncate">{String(r[cfg.titleField])}</span>
              {cfg.subField && <span className="font-label text-label-sm text-outline truncate">{String(r[cfg.subField] ?? "")}</span>}
            </Link>
            {r.published === false && (
              <span className="px-gutter-sm py-gutter-xs rounded-full border border-outline-variant font-label text-label-sm text-outline">Draf</span>
            )}
            <span className="font-label text-label-sm text-outline tabular-nums">#{String(r.sort_order)}</span>
            <Link href={`/admin/${cfg.table}/${r.id}`} aria-label={`Ubah ${String(r[cfg.titleField])}`} className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-outline-variant text-primary hover:border-cyan-accent">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">edit</span>
            </Link>
            <DeleteButton table={cfg.table} id={String(r.id)} name={String(r[cfg.titleField])} />
          </li>
        ))}
      </ul>
    </div>
  );
}
