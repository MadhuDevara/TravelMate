# VELARO API Documentation

Base URL: `http://localhost:4000/api/v1` (development)

## Authentication

All protected endpoints require:

```
Authorization: Bearer <supabase_access_token>
```

## Response Format

### Success

```json
{
  "success": true,
  "data": {},
  "message": "Optional success message",
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

### Error

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable message",
    "details": {
      "field": ["Validation error message"]
    }
  }
}
```

## Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `BAD_REQUEST` | 400 | Invalid request data |
| `VALIDATION_ERROR` | 400 | Zod validation failed |
| `UNAUTHORIZED` | 401 | Missing or invalid token |
| `FORBIDDEN` | 403 | Insufficient permissions |
| `NOT_FOUND` | 404 | Resource not found |
| `CONFLICT` | 409 | Resource conflict |
| `RATE_LIMIT_EXCEEDED` | 429 | Too many requests |
| `INTERNAL_SERVER_ERROR` | 500 | Server error |

## Endpoints

### Health

#### `GET /health`

Server health check (no auth required).

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-06-21T12:00:00.000Z"
}
```

#### `GET /api/v1/health`

API health check.

**Response:**
```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "version": "1.0.0",
    "timestamp": "2026-06-21T12:00:00.000Z"
  }
}
```

### Authentication

#### `POST /api/v1/auth/register`

Register a new customer account.

**Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword",
  "fullName": "John Doe"
}
```

**Response:** `201 Created`

#### `POST /api/v1/auth/login`

Login with email and password.

**Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

**Response:** `200 OK` with user and session tokens.

#### `GET /api/v1/auth/me`

Get current authenticated user. **Requires auth.**

#### `POST /api/v1/auth/logout`

Logout current session. **Requires auth.**

## Rate Limiting

- General API: 100 requests per 15 minutes per IP
- Auth endpoints: 20 requests per 15 minutes per IP

## Future Endpoints (Phase 2+)

- Products CRUD
- Categories
- Cart & Checkout
- Orders
- Payments (Razorpay)
- Reviews
- Coupons
- Admin analytics

See `roadmap.md` for full API expansion timeline.
