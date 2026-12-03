begin;
alter table public.deals add column if not exists property_type text;
commit;
