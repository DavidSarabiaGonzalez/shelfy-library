# Shelfy

**Library management that looks and feels like a library.**

Shelfy helps you keep track of books, authors, users and loans. Instead of generic charts and status badges, it uses the objects of a real library: book spines, call numbers and index cards. You see your collection as a shelf, and the overdue books stand out in front of it.

## Features

- **Dashboard** with a bookshelf of your collection, key figures and rankings drawn as books lying on their side.
- **Books**: searchable catalogue with previews and availability per copy.
- **Authors**: browse and manage authors.
- **Loans**: register, track and return loans, with clear states for active, reserved, returned and overdue.
- **Users**: manage the people who borrow books.
- **Authentication** with protected routes and guest-only routes.
- **Landing page**, built separately with Astro.

## Repository structure

The repository contains two independent projects, each with its own `package.json` and `pnpm-lock.yaml`.

```
.
├── app/        # Web application (React + Vite + TypeScript)
│   ├── public/ # Favicon, icons and fonts (Manrope, IBM Plex Mono)
│   └── src/
│       ├── components/  # Book, BookShelf, InfoCard, SearchBar, PrimaryButton…
│       ├── lib/         # Data access: auth, books, copies, loans, views, supabase
│       ├── pages/       # Home, Login, AuthCallback
│       └── sections/    # Dashboard, Books, Authors, Loans, Users, SideBar, Header
└── landing/    # Landing page (Astro)
    └── src/
        ├── components/  # Hero, MainFeatures, DashboardPreview, Footer…
        ├── layouts/
        ├── pages/
        └── styles/
```

## Tech stack

| Area | Tools |
|---|---|
| App | React, TypeScript, Vite, Tailwind CSS, ESLint |
| Data and authentication | Supabase |
| Landing page | Astro |
| Package manager | pnpm |
| Typography | Manrope (interface), IBM Plex Mono (call numbers and data) |

## Getting started

You will need Node.js, [pnpm](https://pnpm.io/) and a [Supabase](https://supabase.com/) project.

### App

```bash
cd app
pnpm install
pnpm dev
```

Create a `.env` file in `app/` with your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Landing page

```bash
cd landing
pnpm install
pnpm dev
```

## Scripts

Run these from `app/` or `landing/`:

| Command | Description |
|---|---|
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm preview` | Preview the production build |
| `pnpm lint` | Run ESLint (`app` only) |

## Design system: "Ficha y lomo"

Shelfy treats data as physical library objects rather than generic UI elements.

- **The spine (lomo):** an 8 px bar with a binding band, used in rows, statistics and bars.
- **The call number (signatura):** a label with an ink border, such as `N ARA`, used instead of status pills.
- **The index card (ficha):** a burgundy rule, ruled lines and a punched hole, used for the day's tasks.
- **The index tab:** the active navigation item blends into the page.
- **The shelf:** a row of spines in the dashboard header.

Main palette:

| Token | Hex | Use |
|---|---|---|
| Papel | `#F3ECE0` | Page background |
| Hoja | `#FBF7F0` | Cards and fields |
| Lino | `#E7DCC9` | Shelves |
| Tinta | `#2A2118` | Text |
| Cuero | `#5E3F2A` | Primary action |
| Encuadernación | `#3A2A1E` | Sidebar |
| Burdeos | `#8E2A35` | Overdue and errors |
| Azul tinta | `#2F4A6B` | Active and focus |
| Verde | `#3F5B45` | Returned |
| Ocre | `#B8862B` | Reserved |

Each colour means one thing across the whole product, and states never rely on colour alone. The full guide is in [`DESIGN.md`](./DESIGN.md).

## Deployment

Both projects build to static files with `pnpm build` (output in `dist/`), so they can be hosted on Vercel, Netlify, Cloudflare Pages or GitHub Pages. For the app, add your production URL to the allowed redirect URLs in Supabase so that `AuthCallback` works.

## License

This project is currently private and all rights are reserved. It may be released under an open-source licence in the future.
