# AI SaaS App

Minimal full-stack AI SaaS starter built with **Next.js App Router + Tailwind + NextAuth (Credentials) + Prisma + SQLite**.

## Features
- Email/password **signup + login**
- **Dashboard** with prompt box
- Calls an **AI API** (OpenAI) from a server route
- Saves per-user **history** (prompt + response + token usage)
- **Dark mode** (next-themes)
- Copy-to-clipboard
- Basic per-user rate limiting (best-effort)

## Tech
- Next.js (App Router)
- Tailwind CSS
- NextAuth (Credentials)
- Prisma + SQLite
- OpenAI SDK

## Local Setup

### 1) Install
```bash
npm install
```

### 2) Configure env
Copy `.env.example` → `.env` and set values:
```bash
cp .env.example .env
```

Required:
- `AUTH_SECRET` (generate)
- `OPENAI_API_KEY`

SQLite:
- `DATABASE_URL="file:./dev.db"`

Generate a secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 3) Migrate DB
```bash
npx prisma migrate dev
```

### 4) Run
```bash
npm run dev
```
Open: http://localhost:3000

## Deploy (Vercel)

1. Push to GitHub
2. Import into Vercel
3. Set env vars in Vercel:
   - `AUTH_SECRET`
   - `OPENAI_API_KEY`
   - `OPENAI_MODEL` (optional)
   - `DATABASE_URL`

### Note on SQLite
SQLite works best on a single instance. On Vercel, use a hosted DB for production (Postgres/PlanetScale/etc.).

## Scripts
- `npm run dev`
- `npm run build`
- `npm run lint`

