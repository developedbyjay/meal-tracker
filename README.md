# Meal Tracker

A web app for logging meals and seeing the day's calories and nutrients. Admins manage the food list, and users build their meals from it.

## Features

**For users**
- Log a meal from the food list with amounts and serving units
- See daily totals for calories, protein, carbs, fat, sugar and fibre
- Filter meals by date

**For admins**
- Manage foods, categories and serving units
- Search foods, filter by calories, protein and category, and sort the results

**Across the app**
- Sign up and sign in, with separate admin and user areas
- Loading skeletons, empty states and form error messages
- Light and dark mode

## Tech stack

Next.js 15, React 19, TypeScript, Tailwind CSS 4, shadcn/ui, TanStack Query, Zustand, React Hook Form, Zod, Auth.js, Prisma, SQLite

## Project structure

Each page keeps its own components, data hooks, store and schema together:

```
src/app/(dashboard)/client
  _components   UI for this page
  _services     Server actions and TanStack Query hooks
  _libs         Zustand store
  _types        Zod schemas
```

## Run it locally

```bash
git clone https://github.com/developedbyjay/meal-tracker.git
cd meal-tracker
pnpm install
```

Create `.env`:

```env
DATABASE_URL="file:./dev.db"
AUTH_SECRET=any-long-random-string
```

```bash
pnpm db:migrate
pnpm db:seed
pnpm dev
```

The seed creates a local admin account. Its details are in `prisma/seed.ts`. Open `http://localhost:3000`.

## Author

Okegbemi Joshua · [GitHub](https://github.com/developedbyjay) · [LinkedIn](https://www.linkedin.com/in/okegbemi-joshua-8225a221a/)
