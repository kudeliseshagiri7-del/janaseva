# JanaSeva AI — Setup / సెటప్

## 1. Dependencies (bun)

```bash
bun install
```

## 2. Environment file

Create a file named `.env` in this folder with your own backend keys:

```
SUPABASE_PROJECT_ID=your-project-id
SUPABASE_PUBLISHABLE_KEY=your-publishable-key
SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PROJECT_ID=your-project-id
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
```

These keys were **not** included in this ZIP on purpose — they are secret.
Get them from your own backend project (Lovable Cloud → View Backend).

## 3. Run the app

```bash
bun run dev
```

Open http://localhost:8080

## 4. Build for production

```bash
bun run build
```

## 5. Database (schemes + admin roles)

Run `drizzle/migrations/0000_schemes_table_and_roles.sql` in your backend's
SQL editor. It creates:

- `public.schemes` — new schemes added from the `/admin` page
- `public.user_roles` + `public.has_role()` — who is an admin
- Row Level Security policies so visitors can only read published schemes

To make your own account an admin, run:

```sql
insert into public.user_roles (user_id, role)
values ('your-user-uuid-here', 'admin');
```

Your user UUID is visible in the backend's users list.

## 6. PWA / Install

The app is already a PWA: `public/manifest.webmanifest`, icons, and the
`/install` page are included. Install works only when the app is served from
a real published URL (https), not from a local preview.

## 7. APK

Build the app, publish it to a public URL, then paste that URL into
**pwabuilder.com** — it generates an Android APK/AAB for you.

## Notes

- `src/lib/schemes.ts` + `src/lib/schemes-more.ts` hold the built-in scheme list.
- `src/lib/schemes-db.server.ts` merges those with schemes added from `/admin`.
- `src/lib/budugu.server.ts` is the AI helper's server side (Lovable AI Gateway).
- Amounts and rules in the scheme list are general information and change over
  time — always verify against the official government sites.
