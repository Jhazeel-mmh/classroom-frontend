# Classroom: Frontend

The dashboard of a classroom management system, built with [Refine](https://refine.dev), React 19 and shadcn/ui. The API is [classroom-backend](https://github.com/Jhazeel-mmh/classroom-backend).

It started as a follow-along of a [JavaScript Mastery](https://jsmastery.com) tutorial.

## What it does

- Sign up as student or teacher, sign in and sign out.
- Dashboard with totals and your classes.
- Departments and subjects: lists with search, and create forms for admins.
- Classes: list with search and filters, a create form with banner upload (Cloudinary) and weekly schedule, and a detail page with the invite code.
- Students join a class with that code; teachers see who joined.
- People list for teachers and admins.
- Light and dark theme, and a command palette (<kbd>Ctrl</kbd>+<kbd>K</kbd>).

## Stack

| Area | Tools |
| --- | --- |
| Framework | Refine 5 (resources, routing, auth, notifications) |
| UI | React 19, TypeScript, Tailwind CSS v4, shadcn/ui, lucide-react |
| Tables and forms | TanStack Table, React Hook Form, Zod |
| Auth | Better Auth client |
| Routing | React Router 7 |
| Build | Vite, Docker |

## Getting started

Start the [backend](https://github.com/Jhazeel-mmh/classroom-backend) first.

```bash
git clone https://github.com/Jhazeel-mmh/classroom-frontend.git
cd classroom-frontend
pnpm install
cp .env.example .env          # fill in the Cloudinary values
pnpm dev                      # http://localhost:5173
```

The class banner needs a Cloudinary cloud name and an **unsigned** upload preset. In that preset, limit the file type and size.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the dev server |
| `pnpm build` | Type-check and build for production |
| `pnpm start` | Serve the production build |

With Docker (the `VITE_*` values are read from `.env` when the image is built):

```bash
docker build -t classroom-frontend .
docker run -p 3000:3000 classroom-frontend
```
