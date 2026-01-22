# ⚡ Remote Deployment (Vercel & Supabase)

Since we cannot connect to the database from your local network, we will let **Vercel** handle the database setup during deployment.

## 1. Get Your Database URLs from Supabase
Go to **Project Settings > Database > Connection String > URI**.

*   **DATABASE_URL** (Copy "Transaction Pooler" - Port 6543)
    *   Example: `postgres://...:6543/postgres?pgbouncer=true`
*   **DIRECT_URL** (Copy "Session" - Port 5432)
    *   Example: `postgres://...:5432/postgres`

## 2. Deploy to Vercel
1.  **Push** your latest code to GitHub.
2.  **Import** the project in Vercel.
3.  **Add Environment Variables**:

| Variable | Value |
| :--- | :--- |
| `DATABASE_URL` | Your **Pooler** URL (Port 6543) |
| `DIRECT_URL` | Your **Session** URL (Port 5432) |
| `JWT_SECRET` | `zYO9pfY283hXRyfnFNzkc118rEklLCMEbL/aVyl92FIk=` |

## 3. Verify Deployment
Once the deployment starts, check the **Build Logs** in Vercel.
You should see:
```
> npx prisma db push
🚀  Your database is now in sync with your Prisma schema.
> next build
...
```

This confirms your database is set up and your app is live!
