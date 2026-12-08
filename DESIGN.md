# AdmitAI — Design System

Premium, light SaaS look (Linear / Stripe / Attio polish). No gradients, no
glassmorphism, no dark mode. One accent — **emerald** — with amber/red used
only for status. Everything below is implemented in `tailwind.config.js`,
`src/index.css`, `src/components/ui.tsx` and `src/components/Layout.tsx`;
pages should use these tokens, not one-off values.

## Colors

| Role | Token | Use |
|---|---|---|
| Page background | `slate-50` (`#F8FAFC`) | App body, chat background base |
| Surface | `white` | Cards, sidebar, panels |
| Border | `slate-200/60`–`slate-200` | Card borders, dividers (`slate-100` inside cards) |
| Text primary | `slate-900` | Titles, key values |
| Text body | `slate-800` / `slate-700` | Body copy |
| Text secondary | `slate-500` | Subtitles, helper text (13px) |
| Text muted | `slate-400` | Group labels, footer, placeholders |
| Accent | `emerald-600` (hover `emerald-700`, tint `emerald-50`, ring `emerald-200`) | Primary buttons, active nav, links, focus rings |
| Status warning | `amber-50` bg / `amber-700` text / `amber-200` ring | Demo banner, Sample tags, Warm leads |
| Status danger | `red-50` / `red-600` / `red-700` | Hot leads, danger buttons, errors only |

## Spacing

- **Page shell:** content is `max-w-[1400px] mx-auto`, `px-8 py-8`.
- **Section gap:** 24px (`gap-6` / `space-y-6`) minimum, 32px between major sections.
- **Cards:** padding `p-5`–`p-6`; card headers `px-6 py-5`.
- **Inside cards:** 12–16px between rows; bar rows use `gap-4`.
- Prefer more whitespace over more borders — when in doubt, add padding, not a divider.

## Typography (Inter)

| Style | Size / weight |
|---|---|
| Page title | 24–28px, semibold, `slate-900`, with a muted 13–14px subtitle below |
| Section / card title | 15px (`text-[15px]`), semibold |
| Body | 14px (`text-sm`), line-height 1.5 |
| Secondary | 13px (`text-[13px]`), `slate-500` |
| Micro / labels | 11px uppercase `tracking-wider` `slate-400` for nav group labels; 11–12px for tags |

## Cards

- `rounded-2xl`, `border border-slate-200/60`, `bg-white`, `shadow-card`.
- `shadow-card`: `0 1px 2px rgb(15 23 42 / 0.04), 0 1px 3px rgb(15 23 42 / 0.03)`.
- Hoverable cards add the `.card-hover` helper (or `shadow-lift`:
  `0 4px 12px rgb(15 23 42 / 0.06), 0 2px 4px rgb(15 23 42 / 0.04)`).
- `CardHeader`: title 15px semibold + optional 13px `slate-500` subtitle,
  separated by a `border-slate-100` divider.

## Buttons (`Btn`)

- Height `h-9` (use `h-10` via class for a hero/primary page action), `px-3.5`,
  `text-sm` medium, `rounded-lg`, `transition-all`.
- **Primary:** `emerald-600`, hover `emerald-700`, subtle shadow.
- **Secondary:** white, `ring-1 ring-slate-200`, hover `bg-slate-50`, subtle shadow.
- **Ghost:** transparent, hover `bg-slate-100`. **Danger:** `red-600` — destructive only.
- Focus: `focus-visible:ring-2 ring-emerald-500` on every interactive element.

## Tables

- Header row: 11–12px uppercase/muted labels, `border-b border-slate-100`.
- Body rows: 14px text, 13px secondary values, row padding `py-3`–`py-4`,
  divider `border-slate-100`; hover `bg-slate-50` on interactive rows.
- Numeric columns right-aligned; no zebra striping, no heavy gridlines.

## Badges & pills

- Always `rounded-full`, roomier padding `px-2.5 py-1`, `ring-1 ring-inset`.
- Category colors: Hot = red, Warm = amber, Cold = sky, Invalid/Lost = slate.
- Stage pills: emerald tint. Sample tags: amber tint. Status colors are the
  only place amber/red/sky appear — never as decoration.

## Shell

- Sidebar 256px (`w-64`), white with `border-r border-slate-200/70`; grouped
  nav, group labels 11px uppercase `slate-400`; item icons 18px, `py-2`;
  active item = `emerald-50` bg, `emerald-700` medium text, 3px emerald left bar.
- Demo banner: single slim bar, `h-9`, `amber-50`, `text-xs`, one line.
- Chat (`.chat-bg`): `slate-50` with very subtle `slate-200` dots at 22px —
  light and calm, never beige.
- Scrollbars: thin, slate thumb, everywhere (not just chat panes).
- Selection: `emerald-100` background.
