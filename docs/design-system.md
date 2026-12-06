# Linkbase design system: foundations

Reference for building Linkbase in **Next.js + Tailwind**. Every value here comes from this design system's `tokens/*.css`, `tailwind/theme.css` (Tailwind v4) and `tailwind/tailwind.config.ts` (Tailwind v3). Anything the system does not define is marked **TBD**. Don't make up a value for it.

> Values were measured from reference screenshots (see `readme.md` › Sources). Check them against production before you ship.

## Setup

| Tailwind | What to do |
|---|---|
| v4 | Copy `tailwind/theme.css` into `app/globals.css`. It holds the `@theme` block. |
| v3 | Use `tailwind/tailwind.config.ts`. It uses hex values, so opacity modifiers like `bg-lime/50` work. |
| Fonts | `tailwind/layout.tsx` loads Archivo and DM Sans with `next/font/google` into `--font-archivo` and `--font-dm-sans`. |
| CSS variables | Import `styles.css` (or `tokens/*.css`) to get the `--lb-*` palette and the semantic aliases the components use. |

The class names are the same in v3 and v4: `bg-lime`, `text-neutral-600`, `rounded-card`, `shadow-panel`, `font-display`, `text-display-lg`.

---

## 1. Color

Color names below are Tailwind color keys. Use them with any color utility, such as `bg-*`, `text-*`, `border-*` or `ring-*`. Tailwind classes are shown with `bg-` as the example.

### Ink and neutrals (warm olive-grays)

| Token (CSS var) | Hex | Tailwind |
|---|---|---|
| `--lb-ink` | `#0C0C0C` | `bg-ink` |
| `--lb-neutral-0` | `#FFFFFF` | `bg-neutral-0` |
| `--lb-neutral-25` | `#FAFAF8` | `bg-neutral-25` |
| `--lb-neutral-50` | `#F6F6F4` | `bg-neutral-50` |
| `--lb-neutral-100` | `#F1F1EE` | `bg-neutral-100` |
| `--lb-neutral-200` | `#E3E4DF` | `bg-neutral-200` |
| `--lb-neutral-300` | `#D4D6CF` | `bg-neutral-300` |
| `--lb-neutral-400` | `#B4B6AE` | `bg-neutral-400` |
| `--lb-neutral-500` | `#8A8D84` | `bg-neutral-500` |
| `--lb-neutral-600` | `#676B5F` | `bg-neutral-600` |
| `--lb-neutral-700` | `#4A4D44` | `bg-neutral-700` |
| `--lb-neutral-800` | `#2A2B27` | `bg-neutral-800` |
| `--lb-neutral-900` | `#1C1C1A` | `bg-neutral-900` |
| `--lb-neutral-1000` | `#0C0C0C` | `bg-neutral-1000` |

> ⚠️ This `neutral` scale replaces Tailwind's built-in `neutral` palette for these steps, and it adds steps (0, 25, 1000) that Tailwind doesn't have. Don't mix it with stock Tailwind neutrals.

### Mist (public profile)

| Token | Hex | Tailwind |
|---|---|---|
| `--lb-mist-100` | `#ECEEF1` | `bg-mist-100` |
| `--lb-mist-200` | `#DFE2E7` | `bg-mist-200` |
| `--lb-mist-400` | `#A3A7AB` | `bg-mist-400` |
| `--lb-mist-600` | `#6E7378` | `bg-mist-600` |

### Brand / marketing

| Token | Hex | Tailwind |
|---|---|---|
| `--lb-lime-100` | `#F2F8C4` | `bg-lime-100` |
| `--lb-lime` | `#D2E823` | `bg-lime` |
| `--lb-lime-600` | `#BCD10F` | `bg-lime-600` |
| `--lb-forest` | `#254F1A` | `bg-forest` |
| `--lb-forest-700` | `#1A3A12` | `bg-forest-700` |
| `--lb-cobalt` | `#2665D6` | `bg-cobalt` |
| `--lb-cobalt-700` | `#1B4FAD` | `bg-cobalt-700` |
| `--lb-burgundy` | `#780016` | `bg-burgundy` |
| `--lb-burgundy-800` | `#5A0011` | `bg-burgundy-800` |
| `--lb-blush` | `#E9C0E9` | `bg-blush` |
| `--lb-sage` | `#E8EFD6` | `bg-sage` |
| `--lb-plum` | `#502274` | `bg-plum` |
| `--lb-mustard` | `#D9A934` | `bg-mustard` |
| `--lb-magenta` | `#C42BD8` | `bg-magenta` |
| `--lb-signal` | `#3DDC5B` | `bg-signal` |
| `--lb-signal-700` | `#1F7A2E` | `bg-signal-700` |

### Status

| Token | Hex | Tailwind |
|---|---|---|
| `--lb-success` | `#1F7A2E` | `bg-success` |
| `--lb-success-bg` | `#E4F3E6` | `bg-success-bg` |
| `--lb-danger` | `#C8321E` | `bg-danger` |
| `--lb-danger-bg` | `#FBE7E3` | `bg-danger-bg` |
| `--lb-warning` | `#A86A12` | `bg-warning` |
| `--lb-warning-bg` | `#FBF0D9` | `bg-warning-bg` |
| `--lb-info` | `#2665D6` | `bg-info` |
| `--lb-info-bg` | `#E3ECFB` | `bg-info-bg` |

### Semantic aliases (CSS variables only)

These come from `tokens/colors.css`. **Tailwind has no utilities for them.** Use the base class in the right-hand column, or `bg-[var(--surface-card)]`.

| Alias | Resolves to | Tailwind equivalent |
|---|---|---|
| `--bg-page` | neutral-0 `#FFFFFF` | `bg-neutral-0` |
| `--bg-subtle` | neutral-50 `#F6F6F4` | `bg-neutral-50` |
| `--surface-card` | neutral-0 `#FFFFFF` | `bg-neutral-0` |
| `--surface-sunken` | neutral-100 `#F1F1EE` | `bg-neutral-100` |
| `--surface-inverse` | neutral-900 `#1C1C1A` | `bg-neutral-900` |
| `--surface-profile` | mist-100 `#ECEEF1` | `bg-mist-100` |
| `--backdrop-profile` | mist-400 `#A3A7AB` | `bg-mist-400` |
| `--text-primary` | ink `#0C0C0C` | `text-ink` |
| `--text-secondary` | neutral-600 `#676B5F` | `text-neutral-600` |
| `--text-tertiary` | neutral-500 `#8A8D84` | `text-neutral-500` |
| `--text-inverse` | neutral-0 `#FFFFFF` | `text-neutral-0` |
| `--text-link` | ink `#0C0C0C` | `text-ink` |
| `--border-subtle` | neutral-200 `#E3E4DF` | `border-neutral-200` |
| `--border-default` | neutral-300 `#D4D6CF` | `border-neutral-300` |
| `--border-strong` | ink `#0C0C0C` | `border-ink` |
| `--action-primary` | ink `#0C0C0C` | `bg-ink` |
| `--action-primary-hover` | `#2E2E2C` | `bg-[#2E2E2C]` (not in the palette) |
| `--action-secondary` | neutral-100 | `bg-neutral-100` |
| `--action-secondary-hover` | neutral-200 | `bg-neutral-200` |
| `--action-accent` | lime `#D2E823` | `bg-lime` |
| `--action-accent-hover` | lime-600 `#BCD10F` | `bg-lime-600` |
| `--control-on` | signal-700 `#1F7A2E` | `bg-signal-700` |
| `--control-off` | neutral-300 `#D4D6CF` | `bg-neutral-300` |
| `--focus-ring` | cobalt `#2665D6` | `ring-cobalt` |

### Marketing band pairings

Each band is one flat, full-bleed color. Bands never use gradients.

| Band | Background | Headline |
|---|---|---|
| Hero | `bg-lime` | `text-forest` |
| Feature | `bg-cobalt` | `text-lime` |
| FAQ | `bg-burgundy` | `text-blush` |
| Feature | `bg-sage` | `text-plum` |
| Closing CTA / footer | `bg-plum` | `text-lime` |

**Dark mode:** TBD. The system defines no dark theme.

---

## 2. Typography

| Role | Family | Fallbacks | Tailwind |
|---|---|---|---|
| Display | Archivo (substitute for a proprietary grotesk), `font-stretch: 112%` | Helvetica Neue, Arial, sans-serif | `font-display` |
| Body / UI | DM Sans | Helvetica Neue, Arial, sans-serif | `font-sans` |
| Mono | `ui-monospace, SFMono-Regular, Menlo, monospace` | n/a | stock `font-mono` (no token in Tailwind) |

> `font-stretch: 112%` (`--font-display-stretch`) is **not** in the Tailwind theme. Add `[font-stretch:112%]` wherever you use `font-display`.

### Type scale

| Tailwind | Size | Line height | Tracking | Weight | Use |
|---|---|---|---|---|---|
| `text-display-xl` | 88px | 0.95 | −0.045em | 800 | Marketing hero |
| `text-display-lg` | 64px | 0.95 | −0.045em | 800 | Band headlines |
| `text-display-md` | 48px | 1 | −0.04em | 800 | Section headlines |
| `text-display-sm` | 36px | 1.05 | −0.035em | 800 | Onboarding / small display |
| `text-h1` | 28px | 1.15 | −0.02em | 700 | Page titles |
| `text-h2` | 22px | 1.2 | −0.02em | 600 | Section titles |
| `text-h3` | 18px | 1.25 | −0.01em (v3 only) | 600 | Card titles |
| `text-body-lg` | 18px | 1.45 | n/a | 400 | Lead copy, link titles |
| `text-body` | 16px | 1.45 | n/a | 400 | Default body |
| `text-body-sm` | 14px | 1.4 (v3) | n/a | 400 | Secondary UI |
| `text-caption` | 12px | 1.35 (v3) | n/a | 400–600 | Badges, meta |
| `text-micro` | 11px | 1.3 (v3) | n/a | 400 | Rail labels |

Body tracking is `--tracking-body: -0.005em`. Weights: 400 regular, 500 medium, 600 semibold, 700 bold, 800 black. Allow **one display headline per view**. Use sentence case everywhere.

> ⚠️ The v3 config and v4 theme disagree in a few places. v4 sets no line height for the body sizes and no tracking for `h3`. Use the v3 values above in both versions.

**Responsive type:** the system only uses `clamp()` for display sizes in the marketing UI kit (for example `clamp(48px, 7vw, 88px)` for the hero). Other responsive steps are TBD.

---

## 3. Spacing

4px base. These are CSS variables. They map onto Tailwind's default 4px spacing scale (`p-4` = 16px), so you can use stock utilities.

| Token | px | Tailwind |
|---|---|---|
| `--space-0-5` | 2 | `p-0.5` |
| `--space-1` | 4 | `p-1` |
| `--space-2` | 8 | `p-2` |
| `--space-3` | 12 | `p-3` |
| `--space-4` | 16 | `p-4` |
| `--space-5` | 20 | `p-5` |
| `--space-6` | 24 | `p-6` |
| `--space-8` | 32 | `p-8` |
| `--space-10` | 40 | `p-10` |
| `--space-12` | 48 | `p-12` |
| `--space-16` | 64 | `p-16` |
| `--space-20` | 80 | `p-20` |
| `--space-24` | 96 | `p-24` |
| `--space-32` | 128 | `p-32` |

**Rhythm:** profile link stacks use 12–16px gaps. Panels are padded 24–40px. Marketing sections use 96–128px vertical padding.

### Layout widths

| Token | Value | Tailwind |
|---|---|---|
| `--container-max` | 1280px | `max-w-container` |
| `--profile-max` | 580px | `max-w-profile` |
| `--form-max` | 440px | `max-w-form` |
| `--header-h` | 64px | `h-16` |
| `--sidenav-w` | 96px | `w-24` |

---

## 4. Radius

| Tailwind | Value | Use |
|---|---|---|
| `rounded-xs` | 4px | n/a |
| `rounded-sm` | 8px | n/a |
| `rounded-md` / `rounded-input` | 10px | Inputs, square buttons |
| `rounded-lg` / `rounded-link` | 16px | Profile links, accordion items |
| `rounded-xl` / `rounded-card` | 24px | Rows, cards |
| `rounded-2xl` / `rounded-panel` | 32px | Panels, footer card |
| `rounded-3xl` / `rounded-device` | 40px | Phone frames |
| `rounded-full` | 9999px | **Every action** (buttons, pills, icon buttons) |

> These override Tailwind's default `sm`, `md`, `lg`, `xl`, `2xl` and `3xl` radii.

---

## 5. Shadows

Shadows are soft and neutral, and never colored. Borders do most of the separation.

| Tailwind | Value | Use |
|---|---|---|
| `shadow-xs` | `0 1px 2px rgba(12,12,12,.06)` | Switch knob |
| `shadow-sm` | `0 1px 3px rgba(12,12,12,.06), 0 1px 2px rgba(12,12,12,.04)` | Floating profile buttons, thumbnails |
| `shadow-md` | `0 4px 16px rgba(12,12,12,.08)` | Floating pills, shadow link theme |
| `shadow-lg` | `0 12px 40px rgba(12,12,12,.10)` | Device previews |
| `shadow-xl` | `0 24px 64px rgba(12,12,12,.14)` | Hero device mockups |
| `shadow-panel` | `0 0 0 1px rgba(12,12,12,.04), 0 8px 32px rgba(12,12,12,.05)` | Top-level panels |
| `--shadow-focus` (CSS only) | `0 0 0 2px #FFF, 0 0 0 4px #2665D6` | Focus ring, see `ui.md` |

---

## 6. Borders

| Use | Width | Color |
|---|---|---|
| Containers, cards | 1px | `border-neutral-200` |
| Outline buttons | 1.5px | `border-neutral-300` (signal button: `border-signal`) |
| Outline profile-link theme | 2px | `border-ink` |

---

## 7. Breakpoints

**TBD.** The system defines no breakpoint tokens, and the Tailwind files don't override `screens`, so Tailwind's defaults apply (`sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536). Those defaults are not a Linkbase decision.

What the system does say about responsiveness:
- Marketing bands are two columns that stack on mobile. The UI kit does this with `grid-template-columns: repeat(auto-fit, minmax(320px, 1fr))`, not with a breakpoint.
- The editor has a left rail, a center panel (max about 580px) and a sticky phone preview. How it collapses on smaller screens is **TBD**.

---

## 8. Motion

| Token | Value | Tailwind |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | `ease-out` (overrides Tailwind's default) |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | not in the theme: `ease-[cubic-bezier(0.65,0,0.35,1)]` |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | `ease-spring` |
| `--duration-fast` | 120ms | `duration-fast` (v3 only) / `duration-[120ms]` |
| `--duration-base` | 200ms | `duration-base` (v3 only) / `duration-[200ms]` |
| `--duration-slow` | 320ms | `duration-slow` (v3 only) / `duration-[320ms]` |
| `--press-scale` | 0.98 | `active:scale-[0.98]` |

Rules:
- Hovers and fades use `ease-out`, 120–200ms.
- Spring easing is **only** for the switch knob and the profile-link hover (`scale(1.015)`).
- Press is `scale(0.98)` over 120ms.
- No page-level entrance animations.
- `prefers-reduced-motion` handling: **TBD**.

```html
<!-- Hover/press on a primary button -->
<button class="bg-ink text-neutral-0 rounded-full transition duration-[120ms] ease-out hover:bg-[#2E2E2C] active:scale-[0.98]">Continue</button>
```

---

## 9. Z-index

| Token | Value |
|---|---|
| `--z-base` | 0 |
| `--z-sticky` | 10 |
| `--z-banner` | 20 |
| `--z-overlay` | 40 |
| `--z-modal` | 50 |
| `--z-toast` | 60 |

These are not in the Tailwind theme. Use `z-10`, `z-20`, `z-40`, `z-50` or `z-[60]`, which give the same numbers.

---

## 10. Iconography

- **Library:** Lucide, used as a substitute (flagged in the readme). Use `lucide-react`.
- **Style:** line icons with rounded caps, stroke 1.75 at 20px, `currentColor`.
- **Sizes used:** 14 in badges, 16, 18, 20 (default), 22, 24.
- **Containers:** usually sit inside 40–56px round gray buttons.
- **Don't use:** emoji, or Unicode characters as icons (the middle dot `·` separator is the one exception).

## 11. Not defined (TBD)

- Logo and wordmark. None was supplied; the name is set in Archivo Bold.
- Dark theme.
- Breakpoint tokens.
- Reduced-motion behavior.
- Production font files (Archivo and DM Sans are Google substitutes).
- Photography. Everything in the system is a placeholder.
