# Classroom: Frontend

The dashboard of a classroom management system, built with [Refine](https://refine.dev), React 19 and shadcn/ui. The API is [classroom-backend](https://github.com/Jhazeel-mmh/classroom-backend).

## What it does

- Sign up as student or teacher, sign in and sign out.
- Dashboard with totals and your classes.
- Departments and subjects: lists with search, and create forms for admins.
- Classes: list with search and filters, a create form with banner upload (Cloudinary) and weekly schedule, and a detail page with the invite code.
- Students join a class with that code; teachers see who joined.
- People list for teachers and admins.
- Light and dark theme, and a command palette (<kbd>Ctrl</kbd>+<kbd>K</kbd>).

## Screenshots

The people and classes shown are sample data.

**A teacher's view of a class:** invite code, schedule and the students who joined.

![Class page with details, schedule, invite code and three students](docs/class-teacher.png)

**The same class before a student joins:** they enter the code their teacher shares.

![Class page with a field for the invite code and a Join class button](docs/class-student.png)

**Classes:** search, filter by status and check how many seats are taken.

![Table of five classes with subject, teacher, seats and status](docs/classes.png)

<details>
<summary>Dashboard and dark theme</summary>

![Dashboard with totals and the teacher's classes](docs/dashboard.png)

![Subjects list in the dark theme](docs/subjects-dark.png)

</details>

## Stack

| Area | Tools |
| --- | --- |
| Framework | Refine 5 (resources, routing, auth, notifications) |
| UI | React 19, TypeScript, Tailwind CSS v4, shadcn/ui, lucide-react |
| Tables and forms | TanStack Table, React Hook Form, Zod |
| Auth | Better Auth client |
| Routing | React Router 7 |
| Build | Vite, Docker |

## Run it locally

You need both repos: the API on port 8000 and this app on port 5173.

**Before you start**

- Node.js 22 (22.21 or later) or 24 (24.5 or later), and [pnpm](https://pnpm.io/installation)
- A PostgreSQL database on [Neon](https://neon.tech)
- A [Cloudinary](https://cloudinary.com) account for class banners. Everything else works without it, but the form to create a class asks for a banner

**1. Start the API**

```bash
git clone https://github.com/Jhazeel-mmh/classroom-backend.git
cd classroom-backend
pnpm install
cp .env.example .env
```

Fill in two values in `.env` and leave the rest as they are:

- `DATABASE_URL`: the connection string from your Neon dashboard
- `BETTER_AUTH_SECRET`: the output of `openssl rand -base64 32`

Then create the tables and start the server:

```bash
pnpm db:migrate
pnpm dev                      # http://localhost:8000
```

**2. Start the frontend**, in a second terminal and outside the backend folder:

```bash
git clone https://github.com/Jhazeel-mmh/classroom-frontend.git
cd classroom-frontend
pnpm install
cp .env.example .env
pnpm dev                      # http://localhost:5173
```

`.env` already points to the local API. To create classes, also set `VITE_CLOUDINARY_CLOUD_NAME` and `VITE_CLOUDINARY_UPLOAD_PRESET` with an **unsigned** preset, and limit its file type and size. Restart `pnpm dev` after changing `.env`.

**3. Create an admin**

Open http://localhost:5173/register and create an account. Then, from the backend folder:

```bash
pnpm make-admin you@example.com
```

Reload the page. A new database is empty, so create a department first, then a subject. After that, teachers can create classes.

To try the whole flow, sign up a teacher and a student in separate browser profiles: the teacher creates a class and shares its invite code, and the student joins with it.

## Commands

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
