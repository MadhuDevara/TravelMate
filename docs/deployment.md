# VELARO Deployment Guide

## Frontend & Admin (Vercel)

### 1. Connect Repository

1. Import project in [Vercel Dashboard](https://vercel.com)
2. Set root directory to `frontend` or `admin`
3. Framework preset: Vite

### 2. Environment Variables

**Frontend:**
```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_API_URL=https://api.velaro.com/api/v1
VITE_APP_URL=https://velaro.com
VITE_APP_NAME=VELARO
```

**Admin:**
```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_ADMIN_API_URL=https://api.velaro.com/api/v1
```

### 3. Build Settings

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

## Backend (Ubuntu VPS)

### 1. Server Setup

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2 and Nginx
sudo npm install -g pm2
sudo apt install -y nginx certbot python3-certbot-nginx
```

### 2. Deploy Application

```bash
git clone <repository-url> /var/www/velaro
cd /var/www/velaro
npm install
npm run build:backend

# Configure environment
cp backend/.env.example backend/.env
# Edit backend/.env with production values

# Start with PM2
pm2 start backend/ecosystem.config.cjs --env production
pm2 save
pm2 startup
```

### 3. Nginx Configuration

```nginx
server {
    listen 80;
    server_name api.velaro.com;

    location / {
        proxy_pass http://127.0.0.1:4000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 4. SSL

```bash
sudo certbot --nginx -d api.velaro.com
```

## Supabase

- Use Supabase Cloud (managed)
- Enable automated backups in dashboard
- Configure custom SMTP for auth emails (Resend)

## Monitoring

- **Vercel Analytics** — Frontend performance
- **Supabase Dashboard** — Database, auth, storage metrics
- **PM2** — `pm2 monit`, `pm2 logs`
- **Custom Admin Analytics** — Phase 5

## Backups

- Supabase: Automated daily backups (Pro plan)
- Manual export: `pg_dump` via Supabase CLI
- Export script: Phase 14
