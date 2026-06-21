# VELARO Security

## Authentication

- Supabase Auth with PKCE flow for SPAs
- JWT access tokens with automatic refresh
- Roles in `app_metadata` (never `user_metadata` for authorization)
- Short JWT expiry for sensitive operations

## API Security

- Helmet.js security headers
- CORS restricted to known origins
- Rate limiting (100/15min general, 20/15min auth)
- Input validation with Zod on all endpoints
- Service role key only on backend server

## Database Security

- Row Level Security on all tables (Phase 2)
- Principle of least privilege for policies
- No direct database access from frontend
- Parameterized queries via Supabase SDK

## Environment Variables

| Variable | Exposure | Location |
|----------|----------|----------|
| `VITE_SUPABASE_ANON_KEY` | Public (browser) | Frontend, Admin |
| `SUPABASE_SERVICE_ROLE_KEY` | Secret | Backend only |
| `RAZORPAY_KEY_SECRET` | Secret | Backend only |
| `RESEND_API_KEY` | Secret | Backend only |

## Payment Security (Phase 6)

- Server-side payment verification
- Webhook signature validation
- Never trust client-side payment status

## Deployment Security

- HTTPS everywhere (Let's Encrypt)
- Nginx reverse proxy (no direct Node exposure)
- PM2 process isolation
- Regular dependency updates

## Data Protection

- PII encrypted at rest (Supabase)
- Audit logs for admin actions (Phase 2)
- GDPR-ready data export/deletion (Phase 5)
