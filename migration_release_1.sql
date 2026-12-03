begin;
alter table public.buyers add column if not exists contact_method text, add column if not exists investment_states text[], add column if not exists investment_strategy text[], add column if not exists geography_notes text;
alter table public.offers add column if not exists property_type text;
alter table public.deals add column if not exists property_type text;
create table if not exists public.buyer_documents (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 buyer_id uuid not null references public.buyers(id) on delete restrict,
 file_name text not null,
 file_path text not null unique,
 category text not null,
 created_at timestamptz not null default now()
);
alter table public.buyer_documents enable row level security;
revoke all on public.buyer_documents from public, anon, authenticated;
grant select, insert, delete on public.buyer_documents to authenticated;
drop policy if exists owner_documents on public.buyer_documents;
create policy owner_documents on public.buyer_documents for all to authenticated
using (user_id=auth.uid() and split_part(file_path,'/',1)=auth.uid()::text and split_part(file_path,'/',2)='buyers' and split_part(file_path,'/',3)=buyer_id::text and exists(select 1 from public.buyers p where p.id=buyer_documents.buyer_id and p.user_id=auth.uid()))
with check (user_id=auth.uid() and split_part(file_path,'/',1)=auth.uid()::text and split_part(file_path,'/',2)='buyers' and split_part(file_path,'/',3)=buyer_id::text and exists(select 1 from public.buyers p where p.id=buyer_documents.buyer_id and p.user_id=auth.uid()));
create index if not exists buyer_documents_parent_idx on public.buyer_documents(buyer_id);
create table if not exists public.seller_documents (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 seller_id uuid not null references public.sellers(id) on delete restrict,
 file_name text not null,
 file_path text not null unique,
 category text not null,
 created_at timestamptz not null default now()
);
alter table public.seller_documents enable row level security;
revoke all on public.seller_documents from public, anon, authenticated;
grant select, insert, delete on public.seller_documents to authenticated;
drop policy if exists owner_documents on public.seller_documents;
create policy owner_documents on public.seller_documents for all to authenticated
using (user_id=auth.uid() and split_part(file_path,'/',1)=auth.uid()::text and split_part(file_path,'/',2)='sellers' and split_part(file_path,'/',3)=seller_id::text and exists(select 1 from public.sellers p where p.id=seller_documents.seller_id and p.user_id=auth.uid()))
with check (user_id=auth.uid() and split_part(file_path,'/',1)=auth.uid()::text and split_part(file_path,'/',2)='sellers' and split_part(file_path,'/',3)=seller_id::text and exists(select 1 from public.sellers p where p.id=seller_documents.seller_id and p.user_id=auth.uid()));
create index if not exists seller_documents_parent_idx on public.seller_documents(seller_id);
create table if not exists public.offer_documents (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 offer_id uuid not null references public.offers(id) on delete restrict,
 file_name text not null,
 file_path text not null unique,
 category text not null,
 created_at timestamptz not null default now()
);
alter table public.offer_documents enable row level security;
revoke all on public.offer_documents from public, anon, authenticated;
grant select, insert, delete on public.offer_documents to authenticated;
drop policy if exists owner_documents on public.offer_documents;
create policy owner_documents on public.offer_documents for all to authenticated
using (user_id=auth.uid() and split_part(file_path,'/',1)=auth.uid()::text and split_part(file_path,'/',2)='offers' and split_part(file_path,'/',3)=offer_id::text and exists(select 1 from public.offers p where p.id=offer_documents.offer_id and p.user_id=auth.uid()))
with check (user_id=auth.uid() and split_part(file_path,'/',1)=auth.uid()::text and split_part(file_path,'/',2)='offers' and split_part(file_path,'/',3)=offer_id::text and exists(select 1 from public.offers p where p.id=offer_documents.offer_id and p.user_id=auth.uid()));
create index if not exists offer_documents_parent_idx on public.offer_documents(offer_id);
commit;
