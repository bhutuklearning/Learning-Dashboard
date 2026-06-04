# Learning Dashboard

A production-quality Next.js student learning dashboard with a dark, minimal bento layout, Framer Motion animations, and Supabase-backed course data.

## Tech stack

- Next.js App Router (`src/`)
- TypeScript (strict)
- Tailwind CSS v4
- Framer Motion
- Lucide React
- Supabase (`@supabase/ssr`)

## Getting started

### 1. Install dependencies

Dependencies are already listed in `package.json`. If needed:

```bash
npm install
```

### 2. Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run:

```sql
create table courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null default 0,
  icon_name text not null,
  created_at timestamp with time zone default now()
);

alter table courses enable row level security;

create policy "Allow public read access"
on courses for select
to anon
using (true);

insert into courses (title, progress, icon_name) values
('Advanced React Patterns', 75, 'Code2'),
('System Design Fundamentals', 45, 'Server'),
('TypeScript Deep Dive', 90, 'FileCode'),
('Next.js App Router', 60, 'Layers');
```

> **Note:** The policy says `to anon` — that is a **database role** inside Postgres, not an env variable name. Requests made with your **Publishable** API key run as the `anon` role. You do **not** need a separate “anon” key in `.env.local`.

3. In **Settings → API**, copy the **Project URL** and **Publishable** key (safe for the browser; this replaces the older “anon” label in the dashboard).

### 3. Environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
```

Never commit `.env.local`. It is ignored via `.gitignore`.

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Start development server |
| `npm run build`| Production build         |
| `npm run start`| Start production server  |
| `npm run lint` | Run ESLint               |

## Project structure

```
src/
  app/           # layout, page, loading, globals
  components/    # Dashboard, tiles, Sidebar, ErrorState
  lib/
    supabase/    # server + browser clients
    types.ts
    mock-data.ts # unused when Supabase is wired; kept for reference
```

## Deploy on Vercel

1. Push the repo to GitHub.
2. Import the project on [vercel.com](https://vercel.com).
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` under **Project Settings → Environment Variables**.
4. Deploy.

`vercel.json` is included with `"framework": "nextjs"`.

## License

Private assessment project.
