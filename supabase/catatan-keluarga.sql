-- Catatan pengeluaran keluarga (webgenz.my.id/catatan/...)
-- Jalankan sekali di Supabase: SQL Editor > New query > tempel semua isi berkas ini > Run.
-- Aman dijalankan ulang: tidak menghapus catatan dan tidak menyentuh tabel lain.
-- Tanpa login: yang membuka buku adalah kunci acak di dalam tautannya. Yang disimpan hanya sidik (sha256) kuncinya.

create table if not exists public.buku_keluarga (
  id uuid primary key default gen_random_uuid(),
  kunci_sidik bytea not null unique,
  nama text not null check (char_length(nama) between 1 and 60),
  dibuat timestamptz not null default now()
);
create table if not exists public.buku_kategori (
  buku uuid not null references public.buku_keluarga (id) on delete cascade,
  id text not null check (id ~ '^[a-z0-9-]{1,40}$'),
  nama text not null check (char_length(nama) between 1 and 22),
  dibuat timestamptz not null default now(),
  primary key (buku, id)
);
create table if not exists public.buku_catatan (
  buku uuid not null references public.buku_keluarga (id) on delete cascade,
  id uuid not null,
  tanggal date not null check (tanggal between '2020-01-01' and '2100-01-01'),
  kategori text not null check (kategori ~ '^[a-z0-9-]{1,40}$'),
  nominal bigint not null check (nominal between 1 and 9999999999),
  catatan text not null default '' check (char_length(catatan) <= 60),
  dihapus boolean not null default false,
  dibuat timestamptz not null default clock_timestamp(),
  diubah timestamptz not null default clock_timestamp(),
  primary key (buku, id)
);
create index if not exists buku_catatan_ubah_idx on public.buku_catatan (buku, diubah);

-- Tabelnya tertutup untuk umum. Satu-satunya pintu adalah fungsi catatan_sinkron di bawah.
alter table public.buku_keluarga enable row level security;
alter table public.buku_kategori enable row level security;
alter table public.buku_catatan enable row level security;
revoke all on public.buku_keluarga, public.buku_kategori, public.buku_catatan from anon, authenticated;

-- Kirim perubahan dari satu HP, lalu ambil semua perubahan sejak waktu terakhir.
create or replace function public.catatan_sinkron(p_kunci text, p_isi jsonb default '[]', p_kat jsonb default '[]', p_sejak timestamptz default null)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare b public.buku_keluarga; kini timestamptz := clock_timestamp();
begin
  if p_kunci is null or char_length(p_kunci) <> 32 then return jsonb_build_object('salah', 'kunci'); end if;
  select * into b from public.buku_keluarga where kunci_sidik = sha256(convert_to(p_kunci, 'UTF8'));
  if not found then return jsonb_build_object('salah', 'kunci'); end if;
  if jsonb_typeof(p_isi) <> 'array' or jsonb_typeof(p_kat) <> 'array' or jsonb_array_length(p_isi) > 200 or jsonb_array_length(p_kat) > 50 then
    raise exception 'kiriman terlalu besar';
  end if;
  if jsonb_array_length(p_isi) > 0 and (select count(*) from public.buku_catatan c where c.buku = b.id) > 60000 then raise exception 'buku penuh'; end if;
  if jsonb_array_length(p_kat) > 0 and (select count(*) from public.buku_kategori k where k.buku = b.id) > 100 then raise exception 'kategori penuh'; end if;
  insert into public.buku_kategori (buku, id, nama)
    select distinct on (k ->> 'id') b.id, k ->> 'id', k ->> 'nm' from jsonb_array_elements(p_kat) k
    on conflict (buku, id) do nothing;
  insert into public.buku_catatan as c (buku, id, tanggal, kategori, nominal, catatan, dihapus)
    select distinct on (x.v ->> 'id') b.id, (x.v ->> 'id')::uuid, (x.v ->> 'g')::date, x.v ->> 'k', (x.v ->> 'n')::bigint, coalesce(x.v ->> 'c', ''), coalesce((x.v ->> 'x')::boolean, false)
    from jsonb_array_elements(p_isi) with ordinality x(v, no) order by x.v ->> 'id', x.no desc
    on conflict (buku, id) do update set tanggal = excluded.tanggal, kategori = excluded.kategori, nominal = excluded.nominal,
      catatan = excluded.catatan, dihapus = excluded.dihapus, diubah = clock_timestamp();
  -- mundur 2 menit supaya kiriman HP lain yang bersamaan tidak terlewat; data yang sama boleh terbaca dua kali
  return jsonb_build_object('nama', b.nama, 'sejak', kini - interval '2 minutes',
    'kat', coalesce((select jsonb_agg(jsonb_build_object('id', k.id, 'nm', k.nama) order by k.dibuat, k.id) from public.buku_kategori k where k.buku = b.id), '[]'),
    'isi', coalesce((select jsonb_agg(jsonb_build_object('id', c.id, 'g', c.tanggal, 'k', c.kategori, 'n', c.nominal, 'c', c.catatan, 'x', c.dihapus, 'w', floor(extract(epoch from c.dibuat) * 1000)))
      from public.buku_catatan c where c.buku = b.id and ((p_sejak is null and not c.dihapus) or c.diubah >= p_sejak)), '[]'));
end $$;
revoke all on function public.catatan_sinkron(text, jsonb, jsonb, timestamptz) from public;
grant execute on function public.catatan_sinkron(text, jsonb, jsonb, timestamptz) to anon, authenticated;

-- Membuat buku baru. Hanya bisa dipanggil dari SQL Editor. Tautannya muncul sekali, jadi langsung disalin.
create or replace function public.catatan_buku_baru(p_nama text, p_folder text)
returns text language plpgsql volatile security definer set search_path = '' as $$
declare k text := replace(gen_random_uuid()::text, '-', '');
begin
  insert into public.buku_keluarga (kunci_sidik, nama) values (sha256(convert_to(k, 'UTF8')), p_nama);
  return 'https://www.webgenz.my.id/catatan/' || p_folder || '/' || k || '/buka';
end $$;
revoke all on function public.catatan_buku_baru(text, text) from public, anon, authenticated;
