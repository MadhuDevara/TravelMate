# VELARO Database Documentation

> Full schema implementation in **Phase 2**.

## Overview

VELARO uses Supabase PostgreSQL with Row Level Security (RLS) for all data access control.

## Planned Tables

| Table | Purpose |
|-------|---------|
| `profiles` | Extended user profiles |
| `categories` | Product categories |
| `products` | Product catalog |
| `product_images` | Product image gallery |
| `product_variants` | Size, color, material variants |
| `inventory` | Stock levels per variant |
| `carts` | Shopping carts |
| `cart_items` | Cart line items |
| `wishlists` | Customer wishlists |
| `orders` | Order records |
| `order_items` | Order line items |
| `payments` | Payment transactions |
| `addresses` | Shipping/billing addresses |
| `reviews` | Product reviews |
| `coupons` | Discount coupons |
| `banners` | Homepage banners |
| `blogs` | Travel journal content |
| `newsletter_subscribers` | Email subscribers |
| `contact_messages` | Contact form submissions |
| `audit_logs` | Admin action audit trail |

## Security Model

- **RLS enabled** on all public schema tables
- **Customer data** — users can only access their own records
- **Product data** — public read, admin write
- **Admin roles** — `super_admin`, `admin`, `manager` via `app_metadata`
- **Service role** — backend only, bypasses RLS for admin operations

## Migration Workflow

```bash
# Create new migration
supabase migration new <migration_name>

# Apply migrations
supabase db push

# Reset local database
supabase db reset
```

## Directory Structure

```
database/
├── schema/       # Reference SQL
├── migrations/   # Versioned migrations
├── seeders/      # Development seed data
├── policies/     # RLS policy definitions
└── functions/    # Triggers and functions
```
