# How we work on this site

Edit, check in the browser, commit, push. Say "follow WORKFLOW.md" and the steps below are the default.

## Words we use

| You say | It means |
|---|---|
| **run it** / **dev server** | `pnpm dev`, then open http://localhost:3000/ |
| **check it** | The browser check list below, on the sections that changed, English and Swahili |
| **commit** | `git pull --rebase`, `pnpm build`, commit to the feature branch. Plain message, no AI attribution lines |
| **push** | Push the feature branch and open a pull request into `develop` |
| **pull** | `git pull --rebase`, say what came in |

## Where to edit

The site has three areas, each in its own route group with its own layout:

| Area | Routes | Files |
|---|---|---|
| Landing page | `/`, `/sw`, `/gaps`, `/sw/gaps` | `app/(landing)/`, `app/(landing-sw)/`, `components/landing/`, `content/landing/`, `styles/landing/`, `public/landing/` |
| Guide | `/guide/*` | `app/(guide)/`, `components/guide/`, `lib/guide/` |
| Admin | `/admin/*` | `app/(site)/admin/`, `components/admin/`, `lib/`, `db/` |

The landing page:

- **Words:** `content/landing/en.ts` and `content/landing/sw.ts`. Every copy change goes into both. Their shape is `content/landing/types.ts`; a new field is added there first.
- **Links, people, partners, figures:** `content/landing/shared.ts` (the same in both languages).
- **A section:** `components/landing/<section>/`, holding its component (`Hero.tsx`), its styles (`hero.css`) and, when it moves, its behaviour (`behaviour.js`).
- **Order of sections:** the list in `components/landing/LandingPage.tsx`. Behaviour starts in `components/landing/LandingScripts.tsx`.
- **Colours, type, spacing:** `styles/landing/tokens.css` and `styles/landing/base.css`. Sections use the tokens and add no new hex values.
- **Media:** `public/landing/<section>/`.

## Design rules

- Calm motion: native scroll, one hero frame opening, arrivals that rise once. No pinning, scroll-jacking or scrubbed effects without asking.
- Brand book: gold `#F2B33D` with ink `#14171A` on a white page, one gold thing per view; green and lake for charts and graphics only; the logo always ink in its white circle; Lexend for all text; 8px spacing. The older token names (`--evergreen`, `--pencil`, `--sky`, `--acacia`) point to these colours.
- No blur and no shadows; motion uses opacity and translate only.
- Plain copy: one simple sentence per heading, no eyebrow slogans.
- Sources: a fact gets a small "i" next to it (hover or tap shows the source).

## Content rules

- Every number needs a real source we have read. If it can't be verified, leave it out.
- Testimonials are general: subject and form only, no names, no towns. Invented quotes stay flagged (`PLACEHOLDER_TEACHER_QUOTES` in `content/landing/shared.ts`) until real ones arrive; while flagged they show locally and on previews, not on the live site.
- Students' faces show only in clips with consent, or where students are seen from behind.

## Check it (browser)

On http://localhost:3000/ and http://localhost:3000/sw:

1. Console has no errors; no broken images or videos.
2. Hero: the headline fades in without sliding; the frame opens smoothly on scroll.
3. Every changed section at desktop width and at phone width (about 390px). Text not clipped, nothing overlapping.
4. Hover states that changed: header links, chapter rail, source "i", buttons.
5. Reduced motion (`prefers-reduced-motion`) still shows everything, without animation.
6. `/guide/teachers` and `/admin` still load if shared files changed.

`pnpm build` must pass before a pull request.
