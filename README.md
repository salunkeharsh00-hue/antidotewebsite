# antidotewebsite
Antidote website

## Contact form backend

The contact and partnership inquiry forms submit to `/api/contact`. On Vercel, the API stores each validated inquiry in Supabase and sends a notification using Resend. The Supabase service-role key and Resend API key are read only by the serverless function; never add them to frontend code or commit them.

### Configure Supabase

1. Create a Supabase project.
2. Run [`supabase/contact-schema.sql`](./supabase/contact-schema.sql) in the Supabase SQL Editor. It creates the inquiry table, enables row-level security, and adds a five-submissions-per-hour rate limit using a keyed IP hash. Old rate-limit hashes are removed after two hours.
3. Copy the project URL and service-role key from the Supabase project settings.

### Configure Resend

1. Create a Resend API key.
2. Verify a sender domain in Resend and choose a sender address on that domain.
3. The default destination is `antidotentertainment@gmail.com`; set `CONTACT_TO_EMAIL` to change it.

### Set server environment variables

Set these variables for the Vercel deployment (including Preview/Production as appropriate):

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `RESEND_API_KEY`
- `CONTACT_FROM_EMAIL` (for example, `Antidote Website <forms@your-verified-domain.com>`)
- `CONTACT_TO_EMAIL` (optional; defaults to `antidotentertainment@gmail.com`)

For local development, copy `.env.example` to `.env.local` and fill in the same values. The Vite dev server exposes `/api/contact` locally and reads `.env.local`; the file is git-ignored.

Inquiry records and their contact details remain in Supabase until you delete them. The rate-limit table stores only keyed IP hashes and automatically removes expired entries.

The team application form uses a separate configuration and is not included in this contact backend.
