# Contributing to the Twiga site

Thank you for helping. This repo is the Twiga website: the landing page, the teacher and developer guides, and the admin dashboard.

## Run it

```bash
pnpm install
cp .env.example .env   # the landing page and guide run without a database; admin needs DATABASE_URL
pnpm dev               # http://localhost:3000
```

## Where things live

See [WORKFLOW.md](WORKFLOW.md) for the full map. In short, each area has its own folders, so teams rarely touch the same files:

- Landing page: `components/landing/<section>/` (component, CSS, behaviour together), words in `content/landing/en.ts` and `sw.ts`.
- Guide: `app/(site)/guide/`, `components/guide/`, `lib/guide/`.
- Admin: `app/(site)/admin/`, `components/admin/`, `lib/`, `db/`.

## Adding a landing page section

1. Make a folder `components/landing/<name>/` with `<Name>.tsx` and `<name>.css`. Use class names prefixed with the section (`.name__part`) so styles never collide.
2. Add its words to `content/landing/types.ts`, then to both `en.ts` and `sw.ts`.
3. If it moves, add `behaviour.js` exporting an `init<Name>()` function, and call it from `components/landing/LandingScripts.tsx`.
4. Put its media in `public/landing/<name>/`.
5. Add it to the list in `components/landing/LandingPage.tsx`.

## Pull requests

- Branch from `develop`; open the pull request into `develop`.
- One change per pull request. Copy changes in English and Swahili together.
- Fill in the check list in the pull request template, and make sure `pnpm build` passes.
- Plain commit messages that say what changed.
