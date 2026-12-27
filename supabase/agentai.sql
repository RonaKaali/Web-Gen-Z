-- Papan kendali Webgenz (webgenz.my.id/agentai)
-- Jalankan sekali di Supabase: SQL Editor > New query > tempel semua isi berkas ini > Run.
-- Aman dijalankan ulang. Setiap baris data hanya bisa dibaca dan diubah oleh akun yang membuatnya.

create table if not exists public.calon_klien (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  nama_usaha text not null check (char_length(nama_usaha) between 1 and 200),
  bidang text,
  kota text,
  kontak text,
  sumber text,
  status text not null default 'baru'
    check (status in ('baru', 'dihubungi', 'membalas', 'lihat_contoh', 'nego', 'closing', 'tidak_jadi')),
  paket text check (paket in ('A', 'B', 'C')),
  link_contoh text,
  follow_up date,
  catatan text,
  tgl_dihubungi timestamptz,
  tgl_membalas timestamptz,
  tgl_lihat_contoh timestamptz,
  tgl_closing timestamptz,
  dibuat timestamptz not null default now(),
  diubah timestamptz not null default now()
);

create table if not exists public.klien (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  calon_id uuid references public.calon_klien (id) on delete set null,
  nama_usaha text not null check (char_length(nama_usaha) between 1 and 200),
  paket text check (paket in ('A', 'B', 'C')), -- kosong untuk klien dengan harga lama
  biaya_awal bigint not null default 0 check (biaya_awal >= 0),
  biaya_bulanan bigint not null default 0 check (biaya_bulanan >= 0),
  mulai date not null default current_date,
  status text not null default 'aktif' check (status in ('aktif', 'berhenti')),
  catatan text,
  dibuat timestamptz not null default now(),
  diubah timestamptz not null default now()
);

create table if not exists public.pembayaran (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  klien_id uuid references public.klien (id) on delete set null,
  tanggal date not null default current_date,
  jumlah bigint not null check (jumlah > 0),
  jenis text not null default 'bulanan' check (jenis in ('awal', 'bulanan', 'lain')),
  catatan text,
  dibuat timestamptz not null default now()
);

create index if not exists calon_klien_owner_idx on public.calon_klien (owner_id, status);
create index if not exists klien_owner_idx on public.klien (owner_id, status);
create index if not exists pembayaran_owner_idx on public.pembayaran (owner_id, tanggal);
create index if not exists pembayaran_klien_idx on public.pembayaran (klien_id);
create index if not exists klien_calon_idx on public.klien (calon_id);

-- Catat tanggal pertama kali calon klien sampai di tiap tahap, untuk angka mingguan.
create or replace function public.catat_tahap_calon() returns trigger
language plpgsql set search_path = '' as $$
declare
  urutan text[] := array['baru', 'dihubungi', 'membalas', 'lihat_contoh', 'nego', 'closing'];
  posisi int := coalesce(array_position(urutan, new.status), 0);
begin
  new.diubah := now();
  if posisi >= 2 and new.tgl_dihubungi is null then new.tgl_dihubungi := now(); end if;
  if posisi >= 3 and new.tgl_membalas is null then new.tgl_membalas := now(); end if;
  if posisi >= 4 and new.tgl_lihat_contoh is null then new.tgl_lihat_contoh := now(); end if;
  if posisi >= 6 and new.tgl_closing is null then new.tgl_closing := now(); end if;
  return new;
end $$;

drop trigger if exists calon_klien_tahap on public.calon_klien;
create trigger calon_klien_tahap before insert or update on public.calon_klien
  for each row execute function public.catat_tahap_calon();

create or replace function public.set_diubah() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.diubah := now();
  return new;
end $$;

drop trigger if exists klien_diubah on public.klien;
create trigger klien_diubah before update on public.klien
  for each row execute function public.set_diubah();

-- Hanya pemilik data yang bisa membaca dan mengubah. Pengunjung tanpa login tidak bisa apa-apa.
alter table public.calon_klien enable row level security;
alter table public.klien enable row level security;
alter table public.pembayaran enable row level security;

revoke all on public.calon_klien, public.klien, public.pembayaran from anon;
grant select, insert, update, delete on public.calon_klien, public.klien, public.pembayaran to authenticated;

drop policy if exists pemilik_calon on public.calon_klien;
create policy pemilik_calon on public.calon_klien for all to authenticated
  using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);

drop policy if exists pemilik_klien on public.klien;
create policy pemilik_klien on public.klien for all to authenticated
  using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);

drop policy if exists pemilik_pembayaran on public.pembayaran;
create policy pemilik_pembayaran on public.pembayaran for all to authenticated
  using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);

-- Klien lama (sebelum paket A, B, C) boleh tanpa paket.
alter table public.klien alter column paket drop not null;
