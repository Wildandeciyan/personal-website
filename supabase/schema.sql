-- Jalankan di Supabase Dashboard → SQL Editor (sekali saja).

create extension if not exists "pgcrypto";

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  category text not null check (category in ('web', 'ai', 'data')),
  category_label text not null,
  title text not null,
  summary text not null,
  detail text not null default '',
  stack_short text not null default '',
  stack_full text not null default '',
  image_url text,
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('work', 'education')),
  period text not null,
  place text,
  title text not null,
  organization text not null,
  description text,
  is_active boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.certifications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuer text not null,
  description text not null default '',
  icon text not null default 'verified',
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.skill_groups (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  icon text not null default 'code',
  items text[] not null default '{}',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- Row Level Security: publik hanya boleh membaca, hanya user login yang boleh menulis.
alter table public.projects enable row level security;
alter table public.experiences enable row level security;
alter table public.certifications enable row level security;
alter table public.skill_groups enable row level security;

do $$
declare t text;
begin
  foreach t in array array['projects', 'experiences', 'certifications', 'skill_groups'] loop
    execute format('drop policy if exists "public read" on public.%I', t);
    execute format('drop policy if exists "admin write" on public.%I', t);
    execute format('create policy "public read" on public.%I for select using (true)', t);
    execute format('create policy "admin write" on public.%I for all to authenticated using (true) with check (true)', t);
  end loop;
end $$;

-- Bucket gambar proyek (publik untuk dibaca).
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

drop policy if exists "images public read" on storage.objects;
drop policy if exists "images admin write" on storage.objects;
create policy "images public read" on storage.objects for select using (bucket_id = 'project-images');
create policy "images admin write" on storage.objects for all to authenticated
  using (bucket_id = 'project-images') with check (bucket_id = 'project-images');
