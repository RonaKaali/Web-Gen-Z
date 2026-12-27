-- Kantor agen AI Webgenz: tugas dan laporan tiap agen (webgenz.my.id/agentai).
-- Jalankan setelah supabase/agentai.sql. Aman dijalankan ulang.
-- Rona memberi tugas dari halaman. Claude (dari chat Claude milik Rona) mengambil tugas,
-- mengerjakannya, lalu menulis laporan di sini. Setiap baris hanya bisa dibaca pemiliknya.

create table if not exists public.tugas_agen (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  agen text not null check (agen in ('gen', 'webo', 'nisa', 'zia', 'bima', 'tari', 'jaka')),
  judul text not null check (char_length(judul) between 1 and 300),
  detail text,
  status text not null default 'antre'
    check (status in ('antre', 'dikerjakan', 'menunggu_rona', 'selesai', 'batal')),
  dari text not null default 'rona' check (dari in ('rona', 'agen')),
  laporan text,
  link_hasil text,
  dibuat timestamptz not null default now(),
  mulai timestamptz,
  selesai timestamptz,
  diubah timestamptz not null default now()
);

create table if not exists public.kabar_agen (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  agen text not null check (agen in ('gen', 'webo', 'nisa', 'zia', 'bima', 'tari', 'jaka')),
  tugas_id uuid references public.tugas_agen (id) on delete set null,
  jenis text not null default 'laporan' check (jenis in ('laporan', 'pertanyaan', 'info')),
  isi text not null check (char_length(isi) between 1 and 4000),
  dibaca boolean not null default false,
  dibuat timestamptz not null default now()
);

create index if not exists tugas_agen_owner_idx on public.tugas_agen (owner_id, agen, status);
create index if not exists kabar_agen_owner_idx on public.kabar_agen (owner_id, dibuat desc);
create index if not exists kabar_agen_tugas_idx on public.kabar_agen (tugas_id);

-- Catat kapan tugas mulai dan selesai.
create or replace function public.catat_waktu_tugas() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.diubah := now();
  if new.status = 'dikerjakan' and new.mulai is null then new.mulai := now(); end if;
  if new.status in ('selesai', 'batal') and new.selesai is null then new.selesai := now(); end if;
  if new.status not in ('selesai', 'batal') then new.selesai := null; end if;
  return new;
end $$;

drop trigger if exists tugas_agen_waktu on public.tugas_agen;
create trigger tugas_agen_waktu before insert or update on public.tugas_agen
  for each row execute function public.catat_waktu_tugas();

alter table public.tugas_agen enable row level security;
alter table public.kabar_agen enable row level security;

revoke all on public.tugas_agen, public.kabar_agen from anon;
grant select, insert, update, delete on public.tugas_agen, public.kabar_agen to authenticated;

drop policy if exists pemilik_tugas on public.tugas_agen;
create policy pemilik_tugas on public.tugas_agen for all to authenticated
  using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);

drop policy if exists pemilik_kabar on public.kabar_agen;
create policy pemilik_kabar on public.kabar_agen for all to authenticated
  using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
