# Classroom: Frontend

> 🚧 Work in progress

The admin dashboard for a classroom management system, built with [Refine](https://refine.dev), React 19 and shadcn/ui. The API is [classroom-backend](https://github.com/Jhazeel-mmh/classroom-backend).

## What works today

- App shell with a sidebar, breadcrumbs, a light/dark theme toggle and a command palette (<kbd>Ctrl</kbd>+<kbd>K</kbd>).
- **Subjects** list in a data table, and a create form.
- A custom Refine `DataProvider` that returns mock subjects while the backend endpoints are being built. Switching to the real API means swapping this provider (`src/providers/data.ts`).

## Stack

| Area | Tools |
| --- | --- |
| Framework | Refine 5 (resources, routing, notifications, unsaved-changes warnings) |
| UI | React 19, TypeScript, Tailwind CSS v4, shadcn/ui, lucide-react |
| Tables and forms | TanStack Table, React Hook Form, Zod |
| Routing | React Router 7 |
| Build | Vite, Docker |

## Getting started

```bash
git clone https://github.com/Jhazeel-mmh/classroom-frontend.git
cd classroom-frontend
pnpm install
pnpm dev
```

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the dev server |
| `pnpm build` | Type-check and build for production |
| `pnpm start` | Serve the production build |

To run it with Docker:

```bash
docker build -t classroom-frontend .
docker run -p 3000:3000 classroom-frontend
```

## Roadmap

- [x] Layout, theme and the subjects list
- [ ] Connect to the backend API
- [ ] Departments, classes and enrollments
- [ ] Authentication (sign-in and sign-up forms are already scaffolded)
