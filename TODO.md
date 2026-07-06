# Voltcampus Frontend Design Refactor TODO

## Step 1 — Plan lock-in (done)

- Identify layout divergence between `components/AppShell.tsx` and `routes/admin.tsx`.
- Decide to unify navigation + surface/spacing standards.

## Step 2 — Extract shared navigation primitives (in progress)

- Create reusable components for:
  - Primary nav link list (desktop)
  - Mobile bottom nav
  - Active-state styling helper

## Step 3 — Refactor `components/AppShell.tsx` (pending)

- Replace inline nav + mobile nav logic with the extracted shared components.
- Standardize wrapper surfaces, radii, shadows, and spacing.

## Step 4 — Refactor `routes/admin.tsx` (pending)

- Replace admin sidebar/nav logic with shared navigation primitives where applicable.
- Standardize surfaces/spacing to match AppShell.

## Step 5 — Verify and polish (pending)

- Run lint/build.
- Manual visual check across responsive breakpoints.
