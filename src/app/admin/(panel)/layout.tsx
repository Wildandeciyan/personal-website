import Link from "next/link";
import { adminTables } from "@/lib/admin-config";
import { requireAdmin } from "@/lib/admin-auth";
import { logout } from "../actions";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { user } = await requireAdmin();
  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <aside className="md:w-64 shrink-0 border-b md:border-b-0 md:border-r border-outline-variant bg-surface-container-lowest p-gutter-md flex md:flex-col gap-gutter-md">
        <div className="hidden md:flex flex-col gap-gutter-xs px-gutter-sm pb-gutter-md border-b border-outline-variant">
          <span className="font-headline text-title-md text-on-surface">wildan.dev</span>
          <span className="font-label text-label-sm text-outline truncate">{user.email}</span>
        </div>
        <nav className="flex md:flex-col gap-gutter-xs overflow-x-auto flex-1" aria-label="Menu admin">
          <Link href="/admin" className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full text-on-surface-variant hover:bg-surface-container hover:text-on-surface font-body text-label-lg whitespace-nowrap">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">dashboard</span>Ringkasan
          </Link>
          {Object.values(adminTables).map((t) => (
            <Link key={t.table} href={`/admin/${t.table}`} className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full text-on-surface-variant hover:bg-surface-container hover:text-on-surface font-body text-label-lg whitespace-nowrap">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">{t.icon}</span>{t.label}
            </Link>
          ))}
        </nav>
        <div className="flex md:flex-col gap-gutter-xs">
          <Link href="/admin/settings" className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full text-on-surface-variant hover:bg-surface-container hover:text-on-surface font-body text-label-lg whitespace-nowrap">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">tune</span>Pengaturan Situs
          </Link>
          <a href="/" target="_blank" className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full text-on-surface-variant hover:bg-surface-container font-body text-label-lg whitespace-nowrap">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">open_in_new</span>Lihat situs
          </a>
          <form action={logout}>
            <button type="submit" className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full text-on-surface-variant hover:bg-surface-container font-body text-label-lg whitespace-nowrap cursor-pointer">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">logout</span>Keluar
            </button>
          </form>
        </div>
      </aside>
      <main className="flex-1 p-gutter-md md:p-gutter-xl">{children}</main>
    </div>
  );
}
