begin;
alter table public.buyers add column if not exists contact_method text, add column if not exists investment_states text[], add column if not exists investment_strategy text[], add column if not exists geography_notes text;
commit;
