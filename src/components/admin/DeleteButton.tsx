"use client";
import { remove } from "@/app/admin/actions";

export default function DeleteButton({ table, id, name }: { table: string; id: string; name: string }) {
  return (
    <form
      action={remove.bind(null, table, id)}
      onSubmit={(e) => {
        if (!confirm(`Hapus "${name}"? Tindakan ini tidak bisa dibatalkan.`)) e.preventDefault();
      }}
    >
      <button type="submit" aria-label={`Hapus ${name}`} className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-outline-variant text-error hover:border-error cursor-pointer">
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">delete</span>
      </button>
    </form>
  );
}
