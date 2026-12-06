# Linkbase design system: UI components and patterns

Companion to `design-system.md`. It covers every component in `components/`, the layout patterns, and accessibility. The reference components are React function components with inline styles that read the CSS variables. The Tailwind classes below are translations of those styles. Anything the system doesn't define is marked **TBD**.

**Porting to Next.js:**
- Add `'use client'` to the interactive components: Button, IconButton, Input, Switch, Tabs, SideNavItem, LinkCard, ProfileLink, Pill, AccordionItem and ClaimForm.
- Swap the `Icon` wrapper for `lucide-react` imports.
- Typings live next to each file (`*.d.ts`).
- The reference code tracks hover and press with `useState`. In Tailwind, use `hover:`, `active:` and `focus-visible:` instead.

## Global states

| State | Treatment |
|---|---|
| Hover (fills) | Step one shade darker: neutral-100 → 200, ink → `#2E2E2C`, lime → lime-600 |
| Hover (rows) | Border goes from neutral-200 to neutral-300 |
| Press | `scale(0.98)`, 120ms |
| Focus | `:focus-visible { box-shadow: 0 0 0 2px #FFF, 0 0 0 4px #2665D6 }`. Inputs use a 2px ink inset ring instead. |
| Disabled | `opacity: 0.4`, `cursor: not-allowed`, no hover |
| Loading | **TBD** |

```css
/* globals.css: from tokens/base.css */
:focus-visible { outline: none; box-shadow: 0 0 0 2px #FFFFFF, 0 0 0 4px #2665D6; }
```

---

## Core

### Button

Props: `variant`, `size`, `shape` (`pill` default | `rounded` = 10px), `fullWidth`, `iconLeft`, `iconRight`, `disabled`, `type`.
Base styles: weight 500, 1.5px border, `whitespace-nowrap`, `inline-flex` centered. Press: `active:scale-[0.98]`. Disabled: `opacity-40`.

| Size | Height | Padding-x | Font | Icon | Gap |
|---|---|---|---|---|---|
| `sm` | 36 | 16 | body-sm 14 | 16 | 6 |
| `md` (default) | 48 | 24 | body 16 | 20 | 8 |
| `lg` | 60 | 32 | body-lg 18 | 22 | 10 |

| Variant | Background | Text | Border | Hover background |
|---|---|---|---|---|
| `primary` | `bg-ink` | `text-neutral-0` | transparent | `#2E2E2C` |
| `secondary` | `bg-neutral-100` | `text-ink` | transparent | `bg-neutral-200` |
| `outline` | `bg-neutral-0` | `text-ink` | `border-neutral-300` | `bg-neutral-50` |
| `accent` | `bg-lime` | `text-ink` | transparent | `bg-lime-600` |
| `forest` | `bg-forest` | `text-neutral-0` | transparent | `bg-forest-700` |
| `signal` (upgrade) | transparent | `text-signal` | `border-signal` | `rgba(61,220,91,.12)` |
| `ghost` | transparent | `text-ink` | transparent | `bg-neutral-100` |

```tsx
<button className="inline-flex h-12 items-center justify-center gap-2 rounded-full border-[1.5px] border-transparent bg-ink px-6 text-body font-medium text-neutral-0 transition duration-[120ms] ease-out hover:bg-[#2E2E2C] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40">
  Continue
</button>
```

> The `signal` variant puts `#3DDC5B` text on white, which fails contrast (see Accessibility). It's used on the dark AnnouncementBar. On white, use it only for the outline and keep the text `text-ink`, the way the editor's Upgrade button does.

### IconButton

Props: `icon`, `label` (**required**, used as `aria-label` and `title`), `variant`, `size`, `shape` (`circle` | `rounded` = 16px), `disabled`.

| Size | Box | Icon |
|---|---|---|
| `sm` | 32 | 16 |
| `md` (default) | 40 | 20 |
| `lg` | 48 | 22 |
| `xl` | 56 | 24 |

| Variant | Background | Text | Hover | Shadow |
|---|---|---|---|---|
| `soft` (default) | `bg-neutral-100` | ink | `bg-neutral-200` | none |
| `surface` | `bg-neutral-0` | ink | `bg-neutral-50` | `shadow-sm` |
| `ghost` | transparent | ink | `bg-neutral-100` | none |
| `solid` | `bg-ink` | white | `#2E2E2C` | none |
| `dark` | `bg-neutral-800` | white | `bg-neutral-700` | none |

> `sm` (32px) and `md` (40px) fall below a 44px touch target. On touch layouts, use `lg` or larger, or add hit-area padding.

### Badge

Props: `tone`, `icon`, `children`. 24px high, `rounded-full`, padding-x 10px (24×24 when it has only an icon), caption 12px / 600, icon 14px with stroke 2.

| Tone | Background | Text |
|---|---|---|
| `neutral` | `bg-neutral-100` | `text-ink` |
| `dark` | `bg-neutral-700` | `text-neutral-0` |
| `lime` | `bg-lime` | `text-ink` |
| `success` | `bg-success-bg` | `text-success` |
| `info` | `bg-info-bg` | `text-info` |
| `warning` | `bg-warning-bg` | `text-warning` |
| `danger` | `bg-danger-bg` | `text-danger` |

### Pill (URL / identity chip)

Props: `icon`, `children`, `actionIcon`, `actionLabel`, `onAction`, `onClick`, `variant` (`soft` | `surface`), `size`. Example: the "linkbase.to/you" chip in the editor header and profile footer.

| Size | Height | Font |
|---|---|---|
| `sm` | 40 | body-sm |
| `md` | 52 | body-lg |
| `lg` | 64 | body-lg |

- `soft`: `bg-neutral-100`, hover `bg-neutral-200`.
- `surface`: `bg-neutral-0` + `shadow-md`, hover `bg-neutral-50`.
- Hover only applies when `onClick` is set.
- The action is a nested `<button>` with `aria-label={actionLabel}`.

> ⚠️ When the reference Pill is clickable, its root is a `<div onClick>`. In production, render it as a `<button>` or `<a>`.

### Card

Props: `padding` (`none` 0 | `sm` 16 | `md` 24 | `lg` 40), `radius` (a radius token name, default `card`), `bordered` (default true, `border border-neutral-200`), `elevated` (`shadow-panel`).

```tsx
<div className="rounded-card border border-neutral-200 bg-neutral-0 p-6">…</div>
```

There are no shadows on cards inside lists, and no colored left borders.

### Icon

Props: `name`, `size` (20), `strokeWidth` (1.75), `color` (`currentColor`). Always `aria-hidden`. In Next.js, use `lucide-react`:

```tsx
import { Link } from 'lucide-react';
<Link size={20} strokeWidth={1.75} aria-hidden />
```

---

## Forms

### Input

Props: `label`, `prefix`, `value`, `defaultValue`, `onChange`, `placeholder`, `hint`, `error`, `tone` (`filled` | `white`), `size` (`lg` 56 | `md` 48), `type`, `id`.

- Layout: label (body-sm 14 / 500), then the 8px-gap field, then hint or error (body-sm).
- Field: `rounded-input` (10px), padding-x 16px, input text body-lg 18.
- Prefix: e.g. `linkbase.to/`, in `text-neutral-600`.

| State | Field background | Ring (inset box-shadow) |
|---|---|---|
| Default, `filled` | `bg-neutral-100` | none |
| Default, `white` | `bg-neutral-0` | 1px `neutral-300` |
| Focus | (same) | 2px `ink` |
| Error | (same) | 2px `danger`; message in `text-danger` |
| Disabled | **TBD** | **TBD** |

```tsx
<div className="flex h-14 items-center gap-0.5 rounded-input bg-neutral-100 px-4 focus-within:shadow-[inset_0_0_0_2px_#0C0C0C]">
  <span className="text-body text-neutral-600">linkbase.to/</span>
  <input className="min-w-0 flex-1 bg-transparent text-body-lg outline-none" />
</div>
```

### Switch

Props: `checked`, `onChange`, `disabled`, `label`, `size`. Built as a `<button role="switch" aria-checked>`.

| Size | Track | Knob |
|---|---|---|
| `md` | 52×30 | 24 |
| `sm` | 40×24 | 18 |

- On: `bg-signal-700`. Off: `bg-neutral-300`.
- Knob: white with `shadow-xs`, 3px inset.
- Track color transitions over 200ms `ease-out`. The knob position uses 200ms **`ease-spring`**.
- Disabled: `opacity-40`.

### ClaimForm

Props: `prefix` (`linkbase.to/`), `placeholder` (`yourname`), `buttonLabel` ("Claim your Linkbase"), `buttonVariant` (`forest`), `onSubmit(value)`.

- The field is 60px high, `bg-neutral-0`, `rounded-md`, body-lg, with flex-basis 220px.
- Next to it sits a `lg` Button. The two wrap with a 12px gap.
- Use `forest` on lime bands and `accent` on plum bands.

> ⚠️ The reference input has no `<label>` or `aria-label`. Add `aria-label="Choose your username"`.

---

## Navigation

### SideNavItem (editor rail)

Props: `icon`, `label`, `active`, `onClick`.

- Each item is 72px wide: a 48px circle with the label (body-sm) below and an 8px gap.

| State | Circle | Label |
|---|---|---|
| Default | `bg-neutral-100` | `text-neutral-600`, 400 |
| Hover | `bg-neutral-200` | n/a |
| Active | `bg-ink`, white icon, ring `0 0 0 3px #FFF, 0 0 0 5px #0C0C0C` | `text-ink`, 500; `aria-current="page"` |

### Tabs

Props: `items[{id,label}]`, `value`, `onChange`, `size` (`md` body-lg | `lg` h2 22px).

- Tabs sit 28px apart. Each tab is weight 500 with 12px bottom padding and a 3px underline (radius 2).
- Selected: `text-ink` with an ink underline. Unselected: `text-neutral-600` with no underline.
- Uses `role="tablist"`, `role="tab"` and `aria-selected`.
- Arrow-key navigation and `tabpanel` wiring: **TBD**. They're not implemented and need adding.

### AnnouncementBar

Props: `children`, `actionLabel`, `actionIcon` (`Zap`), `onAction`.

- At least 48px high, `bg-neutral-900`, white body text at 500, centered, wraps with a 12px gap.
- The optional action is a `signal` `sm` Button.

---

## Links and profile

### LinkCard (editor row)

Props: `title`, `thumbnail`, `clicks`, `domain`, `onMenu`, `onClick`.

- Row: `rounded-card`, `bg-neutral-0`, `border-neutral-200` (hover `border-neutral-300`), padding `18px 16px 18px 24px`, 16px gap.
- Thumbnail: 48px square, radius 12, `bg-neutral-100`, `shadow-sm`. It falls back to the `Link` icon.
- Title: body-lg 500, truncated with an ellipsis.
- Meta: `"{n} clicks · domain"` in `text-neutral-600` body, with the dot in `text-neutral-500`. It says "1 click" when there's one.
- Menu: a ghost `md` IconButton labelled "Link options".
- Drag-to-reorder, the visibility toggle in the row, and the editing state: **TBD**.

### ProfileLink (public page button)

Props: `title`, `href`, `variant`, `shape` (`rounded` 16px | `pill`), `showMenu`, `size` (`md` min-h 64 | `sm` min-h 48).

- Layout: title centered at 500, padding `12px 56px`, `MoreVertical` icon on the right at 70% opacity.
- Hover: `scale(1.015)` over 200ms `ease-spring`.

| Variant (profile theme) | Background | Text | Border | Shadow |
|---|---|---|---|---|
| `fill` | `bg-neutral-0` | ink | none | none |
| `shadow` | `bg-neutral-0` | ink | none | `shadow-md` |
| `outline` | transparent | ink | 2px ink | none |
| `dark` | `bg-ink` | white | none | none |

> ⚠️ In the reference, the menu icon sits inside the `<a>`. If the menu gets an action, it needs to be a separate `<button>` that sits next to the link, not inside it.

### FeaturedLink

Props: `title`, `image`, `href`.

- Card: `bg-neutral-0`, `rounded-link`, 8px padding.
- Image: 16:9, radius 12. Without an image it shows a striped placeholder.
- Title: body-sm 500, centered.
- Image alt text: currently `""`. Whether it should describe the image is **TBD**.

### Avatar

Props: `src`, `alt`, `size` (96), `ring` (4px white).

- Shape: round, `bg-neutral-400`.
- Without `src` it draws a neutral silhouette. An initials variant is **TBD**.

---

## Marketing

### AccordionItem

Props: `question`, `children`, `defaultOpen`, `tone`.

- Container: `rounded-lg` (16px). Header: padding `22px 24px`, body-lg 600, with a `ChevronDown` that rotates 180° over 200ms.
- Body: padding `0 24px 24px`, body text at 90% opacity.
- The header uses `aria-expanded`.

| Tone | Background | Text |
|---|---|---|
| `burgundy` (default) | `bg-burgundy-800` | `text-blush` |
| `light` | `bg-neutral-0` | ink |
| `sunken` | `bg-neutral-100` | ink |

> Add `aria-controls` linking the header to its panel. The reference doesn't have it.

---

## Layout patterns

### Marketing page

- **Nav:** a sticky floating pill. Its contents are **TBD** beyond `ui_kits/marketing/Nav.jsx`.
- **Bands:** full-bleed color sections with 112px vertical padding (96–128 in the guideline) and 20px side padding.
- **Container:** `max-w-container mx-auto`.
- **Columns:** two columns that stack, `grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-12` (hero) or `gap-16` (features).
- **FAQ:** `max-w-[760px]`, items 12px apart.
- **Closing CTA:** `max-w-[640px]`, centered.
- **Footer:** a white `rounded-panel` card with 48px padding, placed on the plum band, with 4 link columns (`auto-fit minmax(180px,1fr)`).

```tsx
<section className="bg-lime px-5 pb-24 pt-[120px]">
  <div className="mx-auto grid max-w-container grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-center gap-12">…</div>
</section>
```

### Editor (app)

- **Rail:** a left icon rail, `--sidenav-w` 96px, built from SideNavItems.
- **Content:** a centered panel, max about 580px, with cards 12–16px apart.
- **Preview:** a sticky phone preview on the right. The device frame is `rounded-device` (40px) with `shadow-lg`/`xl`.
- **Header:** height `--header-h` 64px.
- **Small screens:** how the layout collapses is **TBD**, because the system doesn't define it.

### Public profile

- **Page:** a centered `max-w-profile` (580px) column on `bg-mist-100`. On desktop it sits on a `bg-mist-400` backdrop.
- **Content:** avatar, name, bio, then a stack of ProfileLinks with 12–16px gaps.
- **Corner buttons:** IconButton `surface` with `shadow-sm`.
- **Join banner:** a pill pinned to the bottom, over the system's only gradient, a protection fade from mist to ink.

### Onboarding

- **Split screen:** the left half has a plain form (`max-w-form`, 440px); the right half has full-bleed art on color.
- **Display headline:** for example "Welcome to Linkbase!".
- **Mobile:** how the split collapses is **TBD**.

---

## Accessibility

**Already in the system**
- A visible focus ring on every focusable element (`--shadow-focus`, 2px white plus 2px cobalt). Inputs use a 2px ink ring.
- `aria-label` on IconButton, which requires `label`. `role="switch"` and `aria-checked` on Switch. `aria-expanded` on AccordionItem. `role="tab"` and `aria-selected` on Tabs. `aria-current="page"` on SideNavItem. Icons are `aria-hidden`.
- Input renders a real `<label htmlFor>`.

**Contrast checks on common pairs**

| Pair | Ratio (approx.) | Result |
|---|---|---|
| ink on white | 19.6:1 | ✅ |
| neutral-600 `#676B5F` on white | 5.4:1 | ✅ body |
| neutral-600 on neutral-100 | 4.8:1 | ✅ |
| neutral-500 `#8A8D84` on white | 3.4:1 | ⚠️ large text or non-text only |
| mist-600 `#6E7378` on mist-100 | 4.1:1 | ⚠️ fails 4.5:1 for body; use neutral-600 or darker |
| forest on lime | 6.9:1 | ✅ |
| blush on burgundy | 7.3:1 | ✅ |
| lime on plum | 8.4:1 | ✅ |
| white on cobalt | 5.4:1 | ✅ |
| signal `#3DDC5B` on white | 1.8:1 | ❌ use only as a border or decoration |
| signal on neutral-900 | 9:1+ | ✅ (AnnouncementBar) |

These ratios are computed from the token hex values. Check final pairings in a contrast checker.

**Gaps to fix when porting**
1. Replace `<div onClick>` with `<button>` or `<a>`: Pill when clickable, LinkCard row click.
2. ClaimForm: add an accessible name to the input.
3. Tabs: add arrow-key handling, `aria-controls` and `tabpanel`.
4. AccordionItem: add `aria-controls` and `id`s.
5. Touch targets: IconButton `sm`/`md` (32/40px) and Button `sm` (36px) are under 44px. Avoid them on touch screens or add padding.
6. ProfileLink: an overflow menu inside an `<a>` is invalid if it's interactive.
7. Reduced motion (`prefers-reduced-motion`): **TBD**. Turn off scale and spring effects when it's set.
8. Language and copy: use sentence case and no emoji. Middle-dot separators should be `aria-hidden` or read naturally.

## TBD summary

Loading states · disabled Input styling · LinkCard drag, toggle and editing states · Avatar initials · editor, onboarding and profile responsive collapse · Tabs keyboard model · reduced-motion behavior · dark theme · breakpoint tokens · nav contents.
