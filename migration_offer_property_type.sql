begin;
alter table public.offers add column if not exists property_type text;
commit;
