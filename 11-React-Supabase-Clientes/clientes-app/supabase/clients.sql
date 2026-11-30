-- Ejecutar en Supabase -> SQL Editor -> New query -> Run

create table if not exists public.clients (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  phone text,
  city text,
  created_at timestamptz not null default now()
);

-- Los dos registros de la captura 1
insert into public.clients (name, email, phone, city) values
  ('Ana García López', 'ana.garcia@example.com', '600111222', 'Madrid'),
  ('Carlos Pérez Ruiz', 'carlos.perez@example.com', '600333444', 'Valencia');

-- Seguridad a nivel de fila: sin políticas, la clave anon no podría leer ni insertar.
-- Para esta práctica dejamos leer e insertar a cualquiera (no hay login).
alter table public.clients enable row level security;

create policy "Leer clientes" on public.clients
  for select to anon using (true);

create policy "Insertar clientes" on public.clients
  for insert to anon with check (true);
