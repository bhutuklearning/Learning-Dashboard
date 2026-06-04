# Learning Dashboard

A high-performance student learning dashboard built with a dark, modern bento-grid layout. The application features hardware-accelerated animations, responsive design, and dynamic data fetching from Supabase.

## Architecture & Technology Stack

- **Framework**: Next.js App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Database**: Supabase (@supabase/ssr)

## Design & Architectural Decisions

### Architectural Choices
The application uses a Bento Grid layout to maximize spatial efficiency and present a modern, visually dense interface. Tailwind CSS is leveraged for utility-first styling to ensure rapid iteration, while Framer Motion handles hardware-accelerated micro-interactions and staggered page-load orchestration to create a premium, buttery-smooth feel.

### Server & Client Component Split
To balance performance and interactivity, the application strictly separates Server and Client Components:
- **Server Components:** The main page and Supabase data-fetching logic run entirely on the server. This ensures secure database communication and sends zero JavaScript to the client for the initial data payload, resulting in faster load times.
- **Client Components (`"use client"`):** Interactive UI elements such as the `Dashboard`, `Sidebar`, and the animated Bento tiles (like `CourseCard`) are isolated as Client Components. This enables them to utilize React state and Framer Motion for rich client-side interactivity on top of the server-rendered foundation.

### Challenges Faced
- **Staggered Animations vs Layout Shifts:** Ensuring that Framer Motion's staggered entrance animations fired smoothly without causing jarring layout shifts required careful orchestration of initial opacity states and CSS grid boundaries.
- **Supabase SSR Integration:** Adapting to the latest `@supabase/ssr` package within the Next.js App Router required carefully managing the strict server-client boundaries to ensure data was fetched securely on the server before being passed as static props to the interactive client dashboard.

## Local Development

### 1. Installation

Install the required project dependencies:

```bash
npm install
```

### 2. Database Configuration

1. Create a new project at [Supabase](https://supabase.com).
2. Open the SQL Editor in your Supabase dashboard and execute the following schema:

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

### 3. Environment Variables

Create a `.env.local` file in the project root:

```bash
cp .env.example .env.local
```

Add your Supabase credentials (found in Settings -> API):

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
```

### 4. Start the Application

Start the development server:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

<!-- ## Deployment

The application is optimized for deployment on Vercel. 

1. Push your repository to GitHub.
2. Import the repository into your Vercel dashboard.
3. In the project settings on Vercel, add the following environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
4. Click Deploy. -->

## Scripts Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
