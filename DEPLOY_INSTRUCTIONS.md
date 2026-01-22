# 🚀 Deployment Instructions

Your project is now configured for **PostgreSQL**, which is required for Vercel deployment.

## 1. Get Your Database
1.  Create a PostgreSQL database (using **Vercel Postgres**, **Neon**, or **Supabase**).
2.  Copy the connection string (e.g., `postgres://user:password@host.com/neondb...`).

## 2. Deploy to Vercel
1.  Push this code to GitHub/GitLab.
2.  Import the project in Vercel.
3.  In **Settings > Environment Variables**, add:
    *   `DATABASE_URL`: Paste your connection string.
    *   `JWT_SECRET`: Generate a random string (e.g., `openssl rand -base64 32`).

## 3. Initialize Production Database (One-Time Setup)
After deploying, you need to apply the schema and seed the users (Admin + VIP) to your live database.

Run these commands **locally** from your terminal:

```bash
# 1. Set your local environment to point to the PROD database temporarily
# (Replace with your actual connection string)
$env:DATABASE_URL="postgres://user:password@host/dbname?sslmode=require"

# 2. Push the schema to the database
npx prisma db push

# 3. Seed the admin and VIP users
node prisma/seed.js
```

> **Note**: Your local development `npm run dev` will now expect a PostgreSQL URL. To switch back to SQLite locally, change `provider = "postgresql"` back to `provider = "sqlite"` in `prisma/schema.prisma`.
