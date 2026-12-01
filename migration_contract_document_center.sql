-- WholesaleOS: add a private document center for contracts
create table if not exists public.deal_documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  deal_id uuid not null references public.deals(id) on delete cascade,
  file_name text not null,
  file_path text not null unique,
  category text not null default 'Other',
  created_at timestamptz not null default now()
);
alter table public.deal_documents enable row level security;
drop policy if exists user_owns_deal_documents on public.deal_documents;
create policy user_owns_deal_documents on public.deal_documents
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
grant select, insert, update, delete on public.deal_documents to authenticated;

-- Preserve visibility of agreements uploaded before the document center existed.
insert into public.deal_documents (user_id, deal_id, file_name, file_path, category)
select d.user_id, d.id,
       regexp_replace(d.signed_agreement_path, '^.*/', ''),
       d.signed_agreement_path,
       'Purchase agreement'
from public.deals d
where d.signed_agreement_path is not null
  and not exists (
    select 1 from public.deal_documents dd
    where dd.file_path = d.signed_agreement_path
  );
