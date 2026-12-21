-- Apply once in an owned Supabase project. Review before enabling public access.
begin;
create table public.catalog_products (id text primary key);
insert into public.catalog_products(id) values ('01'), ('02'), ('03'), ('04'), ('05'), ('06'), ('07'), ('08'), ('09'), ('10'), ('11'), ('12'), ('13'), ('14'), ('15'), ('16'), ('17'), ('18'), ('19'), ('20'), ('22'), ('23'), ('24'), ('25'), ('26'), ('27'), ('28'), ('29'), ('30'), ('31'), ('32'), ('33'), ('34'), ('39'), ('40');
alter table public.catalog_products enable row level security;
revoke all on public.catalog_products from anon, authenticated;
grant select on public.catalog_products to anon, authenticated;
create policy catalog_read on public.catalog_products for select to anon, authenticated using (true);

create table public.product_comments (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.catalog_products(id),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  display_name text not null check (char_length(trim(display_name)) between 1 and 60),
  body text not null check (char_length(trim(body)) between 10 and 1000),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);
create index product_comments_listing on public.product_comments(product_id,created_at desc) where status='approved';
alter table public.product_comments enable row level security;
revoke all on public.product_comments from anon, authenticated;
-- Anonymous visitors never receive author UUIDs or private moderation data.
grant select (id,product_id,display_name,body,status,created_at) on public.product_comments to anon, authenticated;
-- Clients cannot supply user_id, status, timestamps, or IDs.
grant insert (product_id,display_name,body) on public.product_comments to authenticated;
create policy published_only on public.product_comments for select to anon, authenticated using (status='approved');

-- Read confirmation on the server, never trust a browser-provided flag.
create function public.comment_email_confirmed() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from auth.users where id=(select auth.uid()) and email_confirmed_at is not null);
$$;
revoke all on function public.comment_email_confirmed() from public, anon;
grant execute on function public.comment_email_confirmed() to authenticated;
create policy submit_pending_comment on public.product_comments for insert to authenticated
with check (user_id=(select auth.uid()) and status='pending' and public.comment_email_confirmed());
-- No client UPDATE/DELETE policies. Moderation is performed in the admin dashboard.
commit;
