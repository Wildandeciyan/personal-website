export type FieldType = "text" | "textarea" | "number" | "checkbox" | "select" | "lines" | "image";

export interface Field {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  help?: string;
  options?: { value: string; label: string }[];
  default?: string | number | boolean;
}

export interface TableConfig {
  table: string;
  label: string;
  singular: string;
  icon: string;
  titleField: string;
  subField?: string;
  fields: Field[];
}

export const adminTables: Record<string, TableConfig> = {
  projects: {
    table: "projects",
    label: "Proyek",
    singular: "proyek",
    icon: "deployed_code",
    titleField: "title",
    subField: "category_label",
    fields: [
      { name: "title", label: "Judul", type: "text", required: true },
      {
        name: "category", label: "Kategori (untuk filter)", type: "select", required: true,
        options: [
          { value: "web", label: "Web Dev" },
          { value: "ai", label: "AI & ML" },
          { value: "data", label: "Data & Otomasi" },
        ],
      },
      { name: "category_label", label: "Label kategori", type: "text", required: true, help: "Contoh: WEB DEV · BRIN RI" },
      { name: "summary", label: "Ringkasan (di kartu)", type: "textarea", required: true },
      { name: "detail", label: "Deskripsi detail (di popup)", type: "textarea" },
      { name: "stack_short", label: "Stack singkat (di kartu)", type: "text", help: "Contoh: Next.js · Tailwind · NextAuth" },
      { name: "stack_full", label: "Stack lengkap (di popup)", type: "text" },
      { name: "image_url", label: "Gambar", type: "image", help: "Tempel URL atau unggah file (maks 4 MB)." },
      { name: "sort_order", label: "Urutan", type: "number", default: 0, help: "Angka kecil tampil lebih dulu." },
      { name: "published", label: "Tampilkan di website", type: "checkbox", default: true },
    ],
  },
  experiences: {
    table: "experiences",
    label: "Pengalaman & Pendidikan",
    singular: "pengalaman",
    icon: "work",
    titleField: "title",
    subField: "organization",
    fields: [
      {
        name: "kind", label: "Jenis", type: "select", required: true,
        options: [
          { value: "work", label: "Pengalaman kerja / magang" },
          { value: "education", label: "Pendidikan" },
        ],
      },
      { name: "title", label: "Jabatan / Jurusan", type: "text", required: true },
      { name: "organization", label: "Instansi / Kampus", type: "text", required: true },
      { name: "period", label: "Periode", type: "text", required: true, help: "Contoh: AGU 2025 – SEP 2025" },
      { name: "place", label: "Lokasi", type: "text", help: "Contoh: BANDUNG" },
      { name: "description", label: "Deskripsi", type: "textarea" },
      { name: "is_active", label: "Tandai \"Aktif\"", type: "checkbox", default: false },
      { name: "sort_order", label: "Urutan", type: "number", default: 0 },
    ],
  },
  certifications: {
    table: "certifications",
    label: "Sertifikasi",
    singular: "sertifikasi",
    icon: "workspace_premium",
    titleField: "title",
    subField: "issuer",
    fields: [
      { name: "title", label: "Nama sertifikasi", type: "text", required: true },
      { name: "issuer", label: "Penerbit", type: "text", required: true },
      { name: "description", label: "Deskripsi", type: "textarea" },
      { name: "icon", label: "Ikon", type: "text", default: "verified", help: "Nama ikon Material Symbols, mis. security, analytics, translate (fonts.google.com/icons)." },
      { name: "sort_order", label: "Urutan", type: "number", default: 0 },
      { name: "published", label: "Tampilkan di website", type: "checkbox", default: true },
    ],
  },
  skill_groups: {
    table: "skill_groups",
    label: "Keahlian",
    singular: "grup keahlian",
    icon: "neurology",
    titleField: "title",
    fields: [
      { name: "title", label: "Nama grup", type: "text", required: true },
      { name: "icon", label: "Ikon", type: "text", default: "code", help: "Nama ikon Material Symbols, mis. neurology, code_blocks." },
      { name: "items", label: "Daftar skill", type: "lines", help: "Satu skill per baris." },
      { name: "sort_order", label: "Urutan", type: "number", default: 0 },
    ],
  },
};

/** Pengaturan situs: satu data tunggal (bukan daftar). */
export const settingsConfig: TableConfig = {
  table: "site_settings",
  label: "Pengaturan Situs",
  singular: "pengaturan situs",
  icon: "tune",
  titleField: "name",
  fields: [
    { name: "profile_image_url", label: "Foto profil", type: "image", help: "Unggah foto (rasio kotak 1:1 paling pas, maks 4 MB). Kosongkan untuk memakai foto bawaan." },
    { name: "name", label: "Nama", type: "text", required: true },
    { name: "role", label: "Headline / peran", type: "text", required: true },
    { name: "intro", label: "Perkenalan singkat", type: "textarea", required: true },
    { name: "availability", label: "Status ketersediaan", type: "text", help: "Contoh: Terbuka untuk Full-Time & Freelance" },
    { name: "location", label: "Lokasi", type: "text" },
    { name: "email", label: "Email kontak", type: "text", required: true },
    { name: "linkedin", label: "Link LinkedIn", type: "text" },
  ],
};
