# Deployment Guide

This project is ready to be deployed to [Vercel](https://vercel.com).

## Database Setup

By default, the project uses SQLite for local development. For production (Vercel), you must use a PostgreSQL database (e.g., Vercel Postgres, Neon, Supabase).

### Steps to Deploy:

1.  **Create a Postgres Database**:
    *   Go to Vercel Storage and create a Postgres database.
    *   Or use Neon/Supabase and get the connection string.

2.  **Update Prisma Schema**:
    *   Open `prisma/schema.prisma`.
    *   Change the provider from `"sqlite"` to `"postgresql"`.

    ```prisma
    datasource db {
      provider = "postgresql"
      url      = env("DATABASE_URL")
    }
    ```

3.  **Environment Variables**:
    *   In your Vercel project settings, add the `DATABASE_URL` environment variable.

4.  **Deploy**:
    *   Push your code to GitHub/GitLab.
    *   Import the project in Vercel.
    *   The build command `npm run build` will automatically run `prisma generate`.

5.  **Initialize Database**:
    *   After deployment, you may need to push the schema to the production DB.
    *   You can do this from your local machine if you update your local `.env` to point to the production DB, or run it via Vercel console if available.
    *   Command: `npx prisma db push`

## Local Development

To run locally:
1.  `npm install`
2.  `npx prisma db push` (creates local SQLite db)
3.  `node prisma/seed.js` (seeds initial data)
4.  `npm run dev`
