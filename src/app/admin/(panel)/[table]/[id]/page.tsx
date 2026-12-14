import { notFound } from "next/navigation";
import { adminTables } from "@/lib/admin-config";
import { requireAdmin } from "@/lib/admin-auth";
import EntityForm from "@/components/admin/EntityForm";
import { save } from "@/app/admin/actions";

export default async function EditPage({ params }: { params: Promise<{ table: string; id: string }> }) {
  const { table, id } = await params;
  const cfg = adminTables[table];
  if (!cfg) notFound();

  let values: Record<string, unknown> = {};
  if (id !== "new") {
    const { supabase } = await requireAdmin();
    const { data } = await supabase.from(cfg.table).select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    values = data;
  } else {
    await requireAdmin();
  }

  return (
    <div className="flex flex-col gap-gutter-xl">
      <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
        {id === "new" ? `Tambah ${cfg.singular}` : `Ubah ${cfg.singular}`}
      </h1>
      <EntityForm cfg={cfg} values={values} formAction={save.bind(null, cfg.table, id)} cancelHref={`/admin/${cfg.table}`} />
    </div>
  );
}
