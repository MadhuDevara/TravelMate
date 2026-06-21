# VELARO Architecture

## Overview

VELARO is a monorepo luxury travel e-commerce platform built for scalability, security, and premium user experience. The architecture follows a decoupled frontend/backend pattern with Supabase as the data and auth layer.

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENTS                                  │
├─────────────────────┬─────────────────────┬─────────────────────┤
│   Frontend (Vercel) │   Admin (Vercel)    │   Mobile (Future)   │
│   React 19 + Vite   │   React 19 + Vite   │                     │
└─────────┬───────────┴─────────┬───────────┴─────────────────────┘
          │                     │
          ▼                     ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND API (VPS)                             │
│                    Express.js + Node.js                          │
│                    PM2 + Nginx + Let's Encrypt                   │
├─────────────────────────────────────────────────────────────────┤
│  Controllers → Services → Repositories → Supabase Admin SDK      │
└─────────────────────────────┬───────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      SUPABASE                                    │
├──────────────┬──────────────┬──────────────┬────────────────────┤
│  PostgreSQL  │  Auth        │  Storage     │  Edge Functions    │
│  + RLS       │  JWT/OAuth   │  Images      │  Webhooks          │
└──────────────┴──────────────┴──────────────┴────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                   EXTERNAL SERVICES                              │
├─────────────────────┬───────────────────────────────────────────┤
│  Razorpay           │  Resend (Email)                           │
└─────────────────────┴───────────────────────────────────────────┘
```

## Monorepo Structure

npm workspaces manage three packages:

- **frontend** — Customer storefront
- **backend** — REST API
- **admin** — Internal dashboard

Shared conventions (not shared packages in Phase 1):
- Design tokens aligned across frontend/admin
- API contract via typed responses
- Supabase as single source of truth

## Technical Decisions

### Why React 19 + Vite (not Next.js)?

- **Vercel deployment** supports Vite SPAs natively
- **Cinematic luxury UX** benefits from client-side animations (Framer Motion)
- **Separation of concerns** — API on VPS, static frontend on CDN
- **Faster dev iteration** with Vite HMR

### Why Express on VPS (not serverless)?

- **Razorpay webhooks** need persistent server endpoints
- **Long-running operations** (inventory sync, email queues)
- **Predictable costs** at scale vs per-invocation pricing
- **PM2** provides process management without Docker complexity

### Why Supabase?

- **PostgreSQL** with full SQL, migrations, RLS
- **Auth** with Google OAuth, OTP, JWT out of the box
- **Realtime** for inventory updates (Phase 7)
- **Storage** for product images with CDN
- **Row Level Security** for multi-tenant data isolation

### Why Zustand + TanStack Query?

- **Zustand** — Lightweight auth/UI state, persisted cart (Phase 4)
- **TanStack Query** — Server state caching, stale-while-revalidate, optimistic updates

## Authentication Architecture

```
Customer Flow:
  Frontend → Supabase Auth (PKCE) → JWT in session
  Frontend → Backend API (Bearer JWT) → Supabase verify token

Admin Flow:
  Admin Panel → Supabase Auth → Role check (app_metadata.role)
  Backend → authorize('super_admin', 'admin', 'manager')
```

**Security rules:**
- Roles stored in `app_metadata` (server-controlled), never `user_metadata`
- Service role key only on backend
- Anon key on frontend clients
- RLS policies enforce data access at database level

## API Architecture

### Response Format

```json
{
  "success": true,
  "data": { },
  "message": "Optional message",
  "meta": { "page": 1, "limit": 20, "total": 100 }
}
```

### Error Format

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request validation failed",
    "details": { "email": ["Invalid email"] }
  }
}
```

### Layered Backend Structure

```
Request → Rate Limiter → Auth Middleware → Validator → Controller → Service → Repository → Supabase
```

## Scalability Decisions

| Concern | Strategy |
|---------|----------|
| Frontend traffic | Vercel Edge CDN, code splitting, lazy routes |
| API load | PM2 cluster mode, Nginx load balancing |
| Database | Supabase connection pooling, indexed queries |
| Images | Supabase Storage + responsive srcset |
| Caching | TanStack Query client cache, HTTP cache headers |
| Search | PostgreSQL full-text (Phase 4), future: dedicated search |

## Deployment Architecture

```
                    ┌──────────────┐
                    │   Vercel     │
                    │  Frontend    │
                    │  + Admin     │
                    └──────┬───────┘
                           │
                    ┌──────▼───────┐
                    │   Nginx      │
                    │  (SSL/TLS)   │
                    └──────┬───────┘
                           │
                    ┌──────▼───────┐
                    │  PM2 + API   │
                    │  Ubuntu VPS  │
                    └──────┬───────┘
                           │
                    ┌──────▼───────┐
                    │  Supabase    │
                    │  Cloud       │
                    └──────────────┘
```

## Phase 1 Deliverables

- [x] Monorepo with npm workspaces
- [x] Frontend scaffold with design system
- [x] Backend API with auth routes
- [x] Admin panel shell
- [x] Supabase configuration
- [x] Environment variable templates
- [x] ESLint + Prettier
- [x] Absolute imports (`@/`)
- [x] Component library foundation
- [x] Auth architecture (Supabase PKCE)
- [x] API architecture (REST, standardized responses)
- [x] Documentation
