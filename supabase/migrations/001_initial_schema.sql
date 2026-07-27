create extension if not exists "uuid-ossp";

create type public.user_role as enum ('client', 'supplier', 'admin');
create type public.supplier_status as enum ('pending', 'approved', 'blocked');
create type public.order_status as enum ('draft', 'pending_payment', 'paid', 'confirmed', 'completed', 'cancelled');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role public.user_role not null default 'client',
  avatar_url text,
  created_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default uuid_generate_v4(),
  name text unique not null,
  slug text unique not null,
  active boolean not null default true
);

create table public.suppliers (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  company_name text not null,
  description text,
  status public.supplier_status not null default 'pending',
  city text,
  state text,
  zip_code text,
  service_radius_km integer not null default 25,
  founder_badge boolean not null default true,
  trial_ends_at timestamptz default (now() + interval '6 months'),
  created_at timestamptz not null default now()
);

create table public.services (
  id uuid primary key default uuid_generate_v4(),
  supplier_id uuid not null references public.suppliers(id) on delete cascade,
  category_id uuid references public.categories(id),
  title text not null,
  description text,
  price numeric(12,2),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default uuid_generate_v4(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  event_type text not null,
  event_date date,
  guests integer,
  budget numeric(12,2),
  zip_code text,
  notes text,
  created_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default uuid_generate_v4(),
  client_id uuid not null references public.profiles(id),
  event_id uuid references public.events(id),
  status public.order_status not null default 'draft',
  subtotal numeric(12,2) not null default 0,
  platform_fee numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0,
  created_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid not null references public.orders(id) on delete cascade,
  service_id uuid references public.services(id),
  supplier_id uuid not null references public.suppliers(id),
  description text not null,
  quantity integer not null default 1,
  unit_price numeric(12,2) not null,
  total numeric(12,2) not null
);

alter table public.profiles enable row level security;
alter table public.suppliers enable row level security;
alter table public.services enable row level security;
alter table public.events enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);
create policy "suppliers_public_approved" on public.suppliers for select using (status = 'approved' or owner_id = auth.uid());
create policy "suppliers_owner_write" on public.suppliers for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "services_public" on public.services for select using (active = true);
create policy "events_owner" on public.events for all using (client_id = auth.uid()) with check (client_id = auth.uid());
create policy "orders_owner" on public.orders for select using (client_id = auth.uid());
