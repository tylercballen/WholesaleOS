-- WholesaleOS: offer-to-contract workflow and private signed agreement storage
alter table public.offers alter column seller drop not null;
alter table public.offers add column if not exists converted_to_deal_id uuid references public.deals(id) on delete set null;
alter table public.deals add column if not exists signed_agreement_path text;

insert into storage.buckets (id, name, public)
values ('signed-agreements', 'signed-agreements', false)
on conflict (id) do nothing;

drop policy if exists "Users can view their signed agreements" on storage.objects;
create policy "Users can view their signed agreements"
on storage.objects for select to authenticated
using (bucket_id = 'signed-agreements' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Users can upload their signed agreements" on storage.objects;
create policy "Users can upload their signed agreements"
on storage.objects for insert to authenticated
with check (bucket_id = 'signed-agreements' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Users can update their signed agreements" on storage.objects;
create policy "Users can update their signed agreements"
on storage.objects for update to authenticated
using (bucket_id = 'signed-agreements' and (storage.foldername(name))[1] = auth.uid()::text)
with check (bucket_id = 'signed-agreements' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Users can delete their signed agreements" on storage.objects;
create policy "Users can delete their signed agreements"
on storage.objects for delete to authenticated
using (bucket_id = 'signed-agreements' and (storage.foldername(name))[1] = auth.uid()::text);
