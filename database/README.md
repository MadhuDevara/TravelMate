# VELARO Database

Supabase PostgreSQL database configuration for the VELARO luxury travel e-commerce platform.

## Structure

```
database/
├── schema/          # Reference SQL schema definitions
├── migrations/      # Versioned migration files
├── seeders/         # Seed data for development
├── policies/        # RLS policy definitions
└── functions/       # Database functions and triggers
```

## Setup

1. Create a Supabase project at https://supabase.com
2. Install Supabase CLI: `npm install -g supabase`
3. Link project: `supabase link --project-ref <your-ref>`
4. Apply migrations (Phase 2): `supabase db push`

## Local Development

```bash
cd database
supabase start
supabase db reset
```

## Security

- All tables use Row Level Security (RLS)
- Service role key is backend-only
- Anon key is used in frontend clients
- Admin roles stored in `app_metadata` (not `user_metadata`)

## Phase 2

Full schema, migrations, RLS policies, and seed data will be created in Phase 2.
