
# WholesaleOS CRM — cloud-ready core MVP

An independent real-estate wholesaling CRM starter inspired by common industry workflows (not affiliated with REsimpli). Includes:
- Email/password accounts
- Supabase cloud database and row-level security
- Investor buyers with multiple acquisition strategies
- Seller leads, seller offers, deal pipeline
- Cash, Seller Finance, Trust Acquisition, Hybrid deal types
- Dashboard, follow-up dates, search and CSV export

## Deploy

1. Create a free project at https://supabase.com.
2. In Supabase SQL Editor, run the complete `supabase/schema.sql`.
3. In Supabase Project Settings → API, copy the Project URL and anon/publishable key.
4. Install Node.js LTS from https://nodejs.org.
5. Extract this ZIP; copy `.env.example` to `.env`, then enter:
   `VITE_SUPABASE_URL=...` and `VITE_SUPABASE_ANON_KEY=...`
6. In this folder run `npm install` then `npm run dev`; open the local URL shown.
7. To host online: push the folder to a private GitHub repository, import it into https://vercel.com, set the same two environment variables in Vercel, and deploy.

## Notes
This is source code, not a live hosted URL. You must create/connect the Supabase and Vercel accounts and deploy it. The app does not yet include phone/SMS/email sending, skip tracing, direct mail, property data feeds, team roles, or advanced workflow automation; those need integrations and may have usage fees. No Supabase service-role key belongs in this frontend. RLS policies restrict records to the signed-in user. Do not store passwords, SSNs, bank details or other unnecessary sensitive data. Creative finance fields are tracking aids, not legal/tax advice; have qualified professionals review deal structures.
