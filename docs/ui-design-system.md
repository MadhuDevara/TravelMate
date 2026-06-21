# VELARO UI Design System

## Brand Identity

**VELARO** — Designed For The Journey.

Visual language inspired by Apple, RIMOWA, TUMI, and Porsche Design.

## Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| Primary | `#0A0A0A` | Text, headers, dark backgrounds |
| Secondary | `#151515` | Elevated dark surfaces |
| Luxury Gold | `#C9A86A` | Accents, CTAs, highlights |
| Ivory | `#F7F4EF` | Page backgrounds |
| Muted | `#A0A0A0` | Secondary text, captions |
| Success | `#22C55E` | Success states |
| Error | `#EF4444` | Error states |

## Typography

| Variant | Font | Size | Usage |
|---------|------|------|-------|
| Display | Cormorant Garamond | 4.5rem | Hero headlines |
| H1 | Cormorant Garamond | 3rem | Page titles |
| H2 | Inter | 2.25rem | Section headings |
| H3 | Inter | 1.5rem | Subsection headings |
| H4 | Inter | 1.125rem | Card titles |
| Body Large | Inter | 1.125rem | Lead paragraphs |
| Body | Inter | 1rem | Default text |
| Caption | Inter | 0.75rem | Labels, metadata |

### Font Loading

```html
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
```

## Spacing

- Section padding: `7.5rem` vertical (desktop), `5rem` (mobile)
- Container max-width: `1280px` (7xl)
- Component gap: `1rem` base, `1.5rem` comfortable, `2rem` spacious

## Shadows

| Token | Value | Usage |
|-------|-------|-------|
| sm | Subtle | Inputs, badges |
| md | Medium | Cards |
| lg | Large | Dropdowns |
| luxury | Dramatic | Featured product cards |

## Components

### Button Variants

- `primary` — Black background, ivory text
- `secondary` — Dark gray background
- `outline` — Border only
- `ghost` — Transparent
- `gold` — Luxury gold gradient

### Card Variants

- `default` — White with subtle border
- `elevated` — White with shadow
- `luxury` — Premium shadow for featured items

## Motion

- Easing: `cubic-bezier(0.25, 0.1, 0.25, 1)` (luxury ease)
- Duration: 150ms (fast), 300ms (normal), 500ms (slow)
- Page transitions via Framer Motion
- Hover: subtle lift (`y: -4px`) on product cards

## Layout Principles

1. **Generous whitespace** — Let products breathe
2. **Editorial photography** — Full-bleed hero images
3. **Minimal chrome** — UI fades behind content
4. **Premium micro-interactions** — Subtle, never flashy
5. **Mobile-first** — Touch-friendly, readable

## Anti-Patterns (Avoid)

- Bright random colors
- Bootstrap-style components
- Excessive glassmorphism
- Cluttered product grids
- Generic stock photo aesthetics
- Aggressive pop-ups

## Implementation

- Tailwind CSS v4 with `@theme` tokens
- TypeScript tokens in `frontend/src/styles/tokens.ts`
- Component library in `frontend/src/components/ui/`
