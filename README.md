# VELARO

**Designed For The Journey.**

Premium luxury travel e-commerce platform — Apple × RIMOWA × TUMI × Porsche Design.

## Brand

- **Name:** VELARO
- **Tagline:** Designed For The Journey.
- **Positioning:** Luxury travel lifestyle brand for premium luggage and accessories

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, Tailwind CSS v4, React Router, TanStack Query, Zustand, Framer Motion |
| Backend | Node.js, Express.js, Supabase JS SDK |
| Database | Supabase PostgreSQL, Auth, Storage, Edge Functions |
| Admin | React 19, Vite, Tailwind CSS v4 |
| Payments | Razorpay (Phase 6) |
| Email | Resend |

## Project Structure

```
velaro/
├── frontend/     # Customer-facing luxury storefront
├── backend/      # Express API server
├── admin/        # Admin dashboard
├── database/     # Supabase migrations, schema, policies
└── docs/         # Architecture and setup documentation
```

## Quick Start

### Prerequisites

- Node.js 20+
- npm 10+
- Supabase account (for full functionality)

### Installation

```bash
# Install all workspace dependencies
npm install

# Copy environment files
cp .env.example backend/.env
cp frontend/.env.example frontend/.env
cp admin/.env.example admin/.env
```

### Development

```bash
# Frontend (port 5173)
npm run dev:frontend

# Admin panel (port 5174)
npm run dev:admin

# Backend API (port 4000)
npm run dev:backend
```

### Build

```bash
npm run build
```

## Development Phases

| Phase | Status | Description |
|-------|--------|-------------|
| 1 | ✅ Complete | Project foundation |
| 2 | Pending | Database design |
| 3 | Pending | Authentication |
| 4 | Pending | Customer website |
| 5 | Pending | Admin panel |
| 6–14 | Pending | Payments, inventory, SEO, etc. |

## Documentation

See the [`docs/`](./docs/) directory for detailed documentation.

## License

Proprietary — All rights reserved.
