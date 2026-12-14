# personal-website

Portofolio Wildan de ciyan — Next.js (App Router) + Tailwind + Supabase, di-deploy ke Vercel.
Konten (proyek, pengalaman, sertifikasi, keahlian) dan pengaturan situs (foto profil, teks hero, email, LinkedIn) dikelola lewat panel admin di `/admin`.

## Setup

### 1. Supabase
1. Buat project di [supabase.com](https://supabase.com).
2. **SQL Editor** → tempel isi `supabase/schema.sql` → Run (membuat tabel, RLS, dan bucket gambar `project-images`).
3. **Authentication → Sign In / Providers**: matikan *Allow new users to sign up*.
4. **Authentication → Users → Add user**: buat akun admin (email + password).
5. **Project Settings → API**: salin `Project URL` dan `anon public key`.

### 2. Lokal
```bash
cp .env.example .env.local   # isi URL, anon key, ADMIN_EMAIL, dan SUPABASE_SERVICE_ROLE_KEY
npm install
npm run seed                 # isi konten awal dari desain (aman diulang, tabel berisi dilewati)
npm run dev                  # http://localhost:3000  ·  admin: /admin
```
Tanpa env Supabase, halaman publik tetap tampil memakai data cadangan di `src/data/seed.json`.

### 3. Vercel
1. Import repo ini di [vercel.com/new](https://vercel.com/new).
2. Environment Variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `ADMIN_EMAIL`.
   (**Jangan** pasang `SUPABASE_SERVICE_ROLE_KEY` di Vercel.)
3. Deploy. Setiap `git push` ke `main` otomatis ter-deploy.

## Struktur
- `src/app/page.tsx` — halaman publik (membaca Supabase, revalidasi 60 detik + saat admin menyimpan)
- `src/app/admin` — login, ringkasan, CRUD (dikonfigurasi di `src/lib/admin-config.ts`)
- `src/middleware.ts` — melindungi `/admin`
- `src/lib/site.ts` — nilai bawaan teks hero/kontak (diubah lewat Admin → Pengaturan Situs)
- `supabase/schema.sql` — skema + kebijakan keamanan
