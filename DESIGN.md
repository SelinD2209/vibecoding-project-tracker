# Vibecoding Project Tracker — Design

**Status:** Filled in for `design-done`. Tracker name: **replaceme**.

**Why this file exists.** This tracker is your tool. It should look like *your* tool — not a generic Kanban with default Tailwind blue. Twenty minutes of design decisions here will be visible on every screen for as long as you use this tracker.

**Who owns this.** You. Fill it in right after (or alongside) the PRD review in M2. Before you start M4 (`data-model`), this file should be filled in and the colors should already be in `tailwind.config.js`.

---

## 1. Mood / vibe

Calm and grey, so the few tasks that still need a human stand out. Orange means me. Everything the AI has stays white and quiet.

References:

- **Claude** – the warm orange as the "human" signal.
- **Vercel** – black and white, Geist, nothing decorative.
- **Linear** – a calm board where status is readable at a glance.

Anti-references — what we are explicitly **not** trying to look like:

- **Trello** – every label gets its own colour, so nothing stands out anymore.
- **Jira** – every field is visible at once, so you read the board instead of seeing it.

replaceme does the opposite: one accent colour, one meaning.

## 2. Color palette

These are the colors the build milestones will reference. Once chosen, paste the hex values into `tailwind.config.js` so you and your AI teammates can use Tailwind utility classes (e.g. `bg-brand-primary`, `border-due-warning`).

### Brand

| Token | Hex | Where it shows up |
|---|---|---|
| `brand-primary` | `#111111` | Primary buttons (Delegate, Save), active filter pill, "Me" badge, focus rings |
| `brand-accent` | `#FF4F00` | Only where a human is needed: 2 px border on "needs you" cards, overdue badge |
| `surface-page` | `#F4F4F3` | Page background, neutral badges |
| `surface-card` | `#FFFFFF` | Cards, header, anchor slots, modal |
| `text-primary` | `#111111` | Titles and body text |
| `text-muted` | `#6F6F6C` | Captions, counts, neutral badges |

### Task type (M6 `tag-style`)

No accent stripes. The type is a small chip at the top of the card.

| Token | Hex | When used |
|---|---|---|
| `type-feature` | `#4A4A48` | Outlined chip with `SquareCode` icon |
| `type-bug` | `#111111` | Filled chip with white `Bug` icon |

### Due-date states (M8 `due-tint`)

| Token | Hex | When used |
|---|---|---|
| `due-safe` | `#6F6F6C` | 2 or more days out (grey badge) |
| `due-warning` | `#C23C00` | Due today or tomorrow (text on `#FFE6D9`) |
| `due-overdue` | `#FF4F00` | Past due (badge fill, text and icon `#111111` for contrast) |
| `due-neutral` | `#9A9A98` | Done ("Completed", overrides date) |

## 3. Typography

| Role | Font | Why |
|---|---|---|
| Heading | Geist SemiBold | Technical and sober like an AI tool, without looking like a code editor. |
| Body | Geist Regular / Medium | One family keeps the board calm; weight does the hierarchy, not new fonts. |
| Monospace (tags, badges, code) | None | Badges use Geist Medium too. A code font would make it look like a dev tool, not a calm board. |

Sizes used (adjusted from the suggestions):

- Wordmark: 29 px / semibold
- Column header: 16 px / semibold, count in regular grey ("To Do · 3")
- Card title: 15 px / medium, one line
- Body: 13 px / regular, one line on cards (full text in the modal)
- Buttons and pills: 13 px / semibold
- Badges and chips: 10 px / medium

## 4. Component principles

- **Cards:** White cards with a thin grey border. Only the ones that need me get an orange border. Nothing looks disabled; done cards are just a little quieter.
- **Buttons:** Primary = black fill (Delegate, Save). Secondary = white with grey border (Copy as Prompt, Cancel). Tertiary = text only (Undo, Delete in red). Red fill only inside the delete dialog. No gradients.
- **Modal:** Centered, dark backdrop, one clear primary button.
- **Empty states:** Dashed border, a dry joke, never sad.
- **Drag affordance (if used):** Cards can be dragged to another column. Grab cursor on hover, dashed outline on the target column. Changing the status in the modal stays the keyboard way.
- **Spacing:** Everything sits on a 4 px grid.
- **Feedback:** One toast pattern for every confirmation. Buttons never change their label.

## 5. Voice / microcopy

| Where | Text |
|---|---|
| "+" button label | "Add task" (tooltip and aria-label on the column "+") |
| Empty column placeholder | "Nothing here needs you. / The machines have it." (Needs you filter) · "No agents running. / Suspiciously quiet." (Everything) |
| Toast after "Copy as Prompt Context" | "Prompt copied. / Your replacement is ready to be briefed." |
| Confirm-delete message | "Delete "{title}"? / You can't replace this decision." |
| Handoff toast (M7 `task-owner`) | "Handed off to {name}." · to me: "Still not replaced. This one's yours." |

## 6. Logo / wordmark

- **Product name:** replaceme
- **Wordmark style:** Asterisk logo (a joke on AI logos) + "replaceme" in Geist SemiBold, black. Black logo in the header, orange version as favicon.

## 7. Out of scope (this hackathon)

To keep design tight, the following are explicitly not part of `design-done`:

- A dark mode toggle. Pick one mode and ship it.
- Multiple themes. One brand, applied consistently.
- Animations beyond a 200 ms fade on toast notifications.
- A custom icon set. Use [Lucide icons](https://lucide.dev) via Tailwind classes if you need any.

---

*DESIGN.md version: hackathon-starter v1*
