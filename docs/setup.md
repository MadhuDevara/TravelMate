# VELARO Setup Guide

## Prerequisites

- **Node.js** 20.0.0 or higher
- **npm** 10.0.0 or higher
- **Git**
- **Supabase account** — [supabase.com](https://supabase.com)
- **Supabase CLI** (optional, for local DB) — `npm install -g supabase`

## Initial Setup

### 1. Clone and Install

```bash
git clone <repository-url> velaro
cd velaro
npm install
```

### 2. Create Supabase Project

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard)
2. Create a new project
3. Note your **Project URL** and **API keys** (anon + service_role)

### 3. Configure Environment Variables

```bash
# Root reference
cp .env.example .env

# Backend
cp backend/.env.example backend/.env

# Frontend
cp frontend/.env.example frontend/.env

# Admin
cp admin/.env.example admin/.env
```

Fill in your Supabase credentials in each `.env` file.

#### Backend `.env`

```env
NODE_ENV=development
PORT=4000
API_VERSION=v1
CORS_ORIGIN=http://localhost:5173,http://localhost:5174
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
```

#### Frontend `.env`

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
VITE_API_URL=http://localhost:4000/api/v1
VITE_APP_URL=http://localhost:5173
VITE_APP_NAME=VELARO
```

### 4. Start Development Servers

Open three terminals:

```bash
# Terminal 1 — Backend API
npm run dev:backend

# Terminal 2 — Frontend
npm run dev:frontend

# Terminal 3 — Admin
npm run dev:admin
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Admin | http://localhost:5174 |
| API | http://localhost:4000 |
| API Health | http://localhost:4000/health |

## Google OAuth Setup (Phase 3)

1. In Supabase Dashboard → Authentication → Providers → Google
2. Enable Google provider
3. Add OAuth credentials from Google Cloud Console
4. Set redirect URL: `https://<project>.supabase.co/auth/v1/callback`
5. Add `http://localhost:5173/auth/callback` to additional redirect URLs

## Code Quality

```bash
# Format all files
npm run format

# Check formatting
npm run format:check

# Lint all workspaces
npm run lint
```

## Build for Production

```bash
npm run build:frontend
npm run build:admin
npm run build:backend
```

## Troubleshooting

### Backend won't start — "Invalid environment variables"

Ensure `backend/.env` has valid `SUPABASE_URL` (must be a URL) and `SUPABASE_SERVICE_ROLE_KEY`.

### Frontend shows Supabase warning

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `frontend/.env`.

### CORS errors

Verify `CORS_ORIGIN` in backend `.env` includes your frontend URL.

### Port already in use

Change ports in `vite.config.ts` (frontend/admin) or `PORT` in backend `.env`.
