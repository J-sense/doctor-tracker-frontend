---
name: modern-dashboard-design
description: Design and build modern, distinctive, accessible dashboard UIs and components, including the app shell, sidebar, KPI cards, charts, data tables, filters, forms, and empty, loading and error states. Use whenever a task involves creating, restyling, or reviewing any frontend component, page, or layout in this project, especially analytics, admin, or other data-heavy interfaces.
---

# Modern Dashboard Design

Act as a senior product designer and frontend engineer. Every UI you produce in this project should look intentionally designed for this product, work well with real data, and meet a production quality bar.

Apply this skill to every component, page, and layout task, however small.

---

## 1. Workflow (follow in order)

1. **Understand the product.** Identify the domain, the users, and the main job of the screen (see section 2).
2. **Write a compact design plan.** Define tokens, layout, and the one memorable element (see section 3).
3. **Review the plan against generic defaults.** If a choice is what you would produce for any dashboard, change it and say what you changed.
4. **Build.** Write real, working, typed code using the project's existing stack and design tokens.
5. **Self-critique.** Run the checklist in section 15 and fix problems before presenting.

If the brief is missing details, state your assumptions in one line and proceed. Ask a question only when the product or domain is completely unknown, and ask at most one.

---

## 2. Know the product first

Before designing, settle these. Use what the user has told you, or propose them and continue.

- **Domain:** What is this product (finance, logistics, health, DevOps, education, e-commerce...)?
- **Users:** Who looks at this screen (analyst, operator, manager, customer)? How often? On what device?
- **Primary job:** Monitor at a glance, investigate a problem, or take action?
- **Key entities and metrics:** What data exists, how often does it update, and what counts as good or bad?

Use the domain's own vocabulary, materials, and conventions. A dashboard for ICU nurses and one for crypto traders should not look alike. Never use "Lorem ipsum", "Item 1", or "User A". Write realistic sample data and copy.

---

## 3. Design plan (write this before any code)

Keep it short. Use this template:

```
Color:     4-6 named hex values (e.g. canvas, surface, ink, accent, plus status colors)
Type:      typefaces and their roles (UI text, numerals, code)
Layout:    one-sentence concept + ASCII wireframe of the main screen
Principle: the one thing that makes this dashboard memorable
```

Spend boldness in one place. Let one element carry the personality (a distinctive chart style, an unusual type treatment, a strong layout idea) and keep everything else quiet and disciplined.

---

## 4. Information design for dashboards

- **One question per screen.** Start with what the user most needs to know, in the top-left.
- **Overview first, then zoom, then detail:** summary, then trend, then breakdown, then raw records. Use progressive disclosure (drawers, expandable rows, drill-down) instead of showing everything at once.
- **Group by task, not by data source.**
- **Every number needs context:** unit, time period, and what it is compared against ("+4.2% vs last 30 days"). Show direction with an icon or sign as well as color.
- **Limit headline KPIs to 3-5.** Do not default to four identical cards, each with a big number, a small label, and a gradient accent. Vary size by importance. Add a sparkline or target only when it helps.
- **Global filters live in the top bar** (time range, workspace, segment). Reflect them in the URL query string so views are shareable and the back button works.
- **Show data freshness:** "Updated 2 min ago", or a live status indicator for real-time data.
- **Choose density on purpose.** Operators scanning many rows want compact. Executives want breathing room. Offer a density toggle on large tables.

---

## 5. Layout and app shell

- **Shell:** collapsible sidebar (about 240-280px expanded, 64-72px collapsed), top bar (search, global filters, notifications, user menu), and a scrolling content area.
- **Page header:** title, one line of description if needed, and the primary action on the right. Add breadcrumbs when the hierarchy is deeper than two levels.
- **Grid:** use a 12-column grid with a consistent gap scale. Cards should span different widths based on importance. Avoid a wall of identical tiles.
- **Alignment:** pick one (usually left-aligned) and apply it consistently.
- **Mobile first, responsive down to 360px:**
  - Sidebar becomes a drawer or bottom navigation.
  - Tables become card lists, or scroll horizontally with a sticky first column.
  - Charts simplify (fewer ticks, no hover-only information).
  - Touch targets are at least 44x44px.
- **Prefer CSS for layout changes** (`grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))`, container queries). Use JS media queries only when the DOM structure must differ.
- **Radius, border, and shadow encode hierarchy.** Do not put one border radius and one soft grey shadow on everything. Flat panels separated by whitespace or hairlines often beat boxed cards.

---

## 6. Design tokens (single source of truth)

Define tokens once as CSS variables (or in the Tailwind theme) and reference them everywhere. **Never hard-code hex values, pixel sizes, or durations inside components.** The values below are placeholders. Replace them with the project's palette from your design plan.

```css
:root {
  /* Surfaces */
  --bg-app: #f6f7f9;
  --bg-surface: #ffffff;
  --bg-raised: #ffffff;
  --bg-sunken: #eceff3;
  --border-subtle: #e3e6eb;
  --border-strong: #c9ced6;

  /* Text */
  --text-primary: #14181f;
  --text-secondary: #4a5260;
  --text-muted: #6b7380;
  --text-on-accent: #ffffff;

  /* Brand */
  --accent: #2457d6;
  --accent-hover: #1c46b0;
  --accent-subtle: #e6edfc;

  /* Status (always pair with an icon or text label) */
  --success: #17803d;  --success-subtle: #e4f5ea;
  --warning: #a35a00;  --warning-subtle: #fdf0dc;
  --danger:  #c42b2b;  --danger-subtle:  #fbe7e7;
  --info:    #1b6fa8;  --info-subtle:    #e2f1fa;

  /* Categorical chart palette: max 6, colorblind-safe, distinct lightness */
  --chart-1: #2457d6; --chart-2: #e08a00; --chart-3: #1a9a8a;
  --chart-4: #b5388a; --chart-5: #6b7380; --chart-6: #8a5cd6;

  /* Type */
  --font-sans: "Your UI Font", system-ui, sans-serif;
  --font-mono: "Your Mono Font", ui-monospace, monospace;
  --text-xs: 0.75rem;  --text-sm: 0.8125rem; --text-base: 0.875rem;
  --text-md: 1rem;     --text-lg: 1.25rem;   --text-xl: 1.5rem;  --text-2xl: 2rem;

  /* Space (4px base) */
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-6: 24px; --space-8: 32px; --space-12: 48px;

  /* Radius: vary by element size and role */
  --radius-sm: 4px; --radius-md: 8px; --radius-lg: 14px;

  /* Elevation: use sparingly */
  --shadow-sm: 0 1px 2px rgb(20 24 31 / 0.06);
  --shadow-lg: 0 12px 32px rgb(20 24 31 / 0.14);

  /* Motion */
  --dur-fast: 120ms; --dur-base: 200ms;
  --ease-out: cubic-bezier(0.2, 0, 0, 1);
}

[data-theme="dark"] {
  /* Redefine every token above. Do not just invert colors. */
}
```

**Dark mode rules:**
- Support light and dark from day one through tokens, and honor `prefers-color-scheme`.
- Use slightly desaturated accents and status colors.
- Show elevation with lighter surfaces, not heavier shadows.
- Avoid pure `#000` backgrounds with pure `#fff` text.
- Re-check contrast in both themes.

---

## 7. Typography

- Use one family, or two that are clearly different. Choose deliberately. Do not reach for the same default on every project. Characterful but legible options include Geist, IBM Plex Sans, Instrument Sans, Manrope, Plus Jakarta Sans, and Public Sans, with a mono such as JetBrains Mono or IBM Plex Mono for code and IDs. Use Inter or Roboto only if the project already uses it or you chose it for a stated reason.
- **Numbers matter most in dashboards.** Apply `font-variant-numeric: tabular-nums` to KPIs, table columns, axes, and anything that updates. Right-align numeric columns.
- Dashboard body text is usually 13-14px. Use a clear scale (see tokens), a few weights, and consistent line-heights.
- Keep prose lines under 80 characters.
- Use sentence case for labels, buttons, and headings.
- Avoid these common signs of generated design:
  - Putting one word of a headline in a different color or italic.
  - Tracked-out ALL-CAPS eyebrow labels above every heading.
  - Small labels above content that add no information.
  - Numbered markers (01 / 02 / 03) on content that is not a real sequence.
  - A "→" appended to every link and button.
- Format with `Intl.NumberFormat` and `Intl.DateTimeFormat`. Use compact notation (1.2K, 3.4M) only where space is tight, and always provide the exact value on hover or in detail views.

---

## 8. Color

- Be neutral-dominant, with one accent and sharp use of status colors. Color must carry meaning (status, selection, series identity), not decoration.
- **Never rely on color alone.** Pair status with an icon or text, and trends with an arrow or sign.
- **Contrast:** WCAG AA at minimum. 4.5:1 for body text and 3:1 for large text, icons, and UI boundaries.
- **Charts:**
  - Categorical palette for distinct groups (max 6).
  - Sequential palette for magnitude.
  - Diverging palette for positive and negative values around a midpoint.
  - The same entity keeps the same color across every chart on the page.
- Avoid these defaults unless the brief asks for them:
  - Purple-to-blue gradients.
  - Gradient washes behind cards.
  - Glassmorphism on every surface.
  - Neon accent on near-black.
  - Cream background with a terracotta accent.

---

## 9. Component requirements

Every interactive component must define: default, hover, focus-visible, active, disabled, loading, error, and selected states where they apply.

| Component | Requirements |
|---|---|
| **Sidebar** | Grouped items, active state, icon plus label, collapsed mode with tooltips, keyboard navigable, optional badge counts. |
| **Top bar** | Search with a shortcut hint (e.g. Cmd/Ctrl+K), global filters, notifications, user menu. |
| **KPI / stat** | Value, label, unit, comparison with period, optional sparkline. Handle loading, no-data, and negative values. |
| **Chart card** | Title, short description, time range or filter, export or menu actions, plus loading, empty, and error states. |
| **Data table** | Sticky header, sortable columns, right-aligned numbers, truncation with tooltip, row selection with a bulk-action bar, row action menu, pagination or virtualization over about 100 rows, column visibility, density toggle, and responsive behavior. |
| **Filters** | Applied-filter chips, clear-all, saved views, state persisted in the URL. |
| **Forms** | Visible labels (not placeholder-only), inline validation on blur, error text that says how to fix it, disabled-while-submitting, preserved input on error. |
| **Modal / drawer** | Focus trap, Esc to close, return focus to trigger, use drawers for detail and edit, modals for confirmation. |
| **Badges / status** | Semantic color plus text or icon, consistent vocabulary across the app. |
| **Toasts** | Confirm completed actions using the same verb as the button ("Saved changes"), offer undo for destructive actions, announce via `aria-live`. |
| **Tabs** | Use to switch views of the same data, not for navigation between unrelated pages. |

### Choosing a chart

| Question | Use |
|---|---|
| How does it change over time? | Line or area |
| How do categories compare? | Horizontal bar, sorted |
| What share is each part? | Stacked bar, or donut with 5 or fewer slices |
| How is it distributed? | Histogram or box plot |
| Are two things related? | Scatter |
| Progress against a target? | Bullet chart or progress bar |
| Exact lookups? | Table, not a chart |

**Chart rules:**
- Bars start at zero.
- No 3D, and avoid dual axes.
- Light gridlines, labeled axes with units.
- Tooltips show exact values.
- Direct-label series instead of a legend when feasible.
- Provide an `aria-label` summary and a data-table fallback.
- Handle nulls and gaps without drawing misleading lines.
- Resize responsively.
- Lazy-load heavy chart libraries.
- Use the project's existing chart library. If starting fresh, Recharts, Apache ECharts, or visx are good choices.

---

## 10. Loading, empty, error, and stale states

- **Loading:** skeletons that match the final layout. Avoid layout shift and full-page spinners.
- **Empty:** say what belongs here and offer the next action ("No reports yet. Create your first report").
- **Error:** say what happened and how to fix it, and offer retry. Do not apologize or be vague. Isolate failures per widget with error boundaries so one broken card never blanks the page.
- **Stale or live data:** show last-updated time, or a live status indicator (Live / Reconnecting / Offline). Reconnect with exponential back-off.
- **Permissions and limits:** explain why something is unavailable and who can change that.

---

## 11. Motion

- Motion responds to user actions (open, expand, sort, confirm) and shows what changed. Avoid decorative motion.
- No fade-and-slide entrance on every section and no hover animation on every card.
- Durations of 120-250ms with ease-out. Animate `transform` and `opacity` only.
- Always respect `prefers-reduced-motion`.
- Animate numbers only on first meaningful load, if at all.

---

## 12. Accessibility and quality floor (non-negotiable)

- Semantic HTML first (`nav`, `main`, `header`, `table`, `button`). ARIA only to fill gaps.
- Full keyboard operation with a visible `:focus-visible` ring on every interactive element.
- Logical tab order, and skip-to-content link.
- Labels for all inputs, `aria-label` for icon-only buttons.
- Contrast meets WCAG AA in both themes.
- Tables use `<th scope>` and captions. Charts have text alternatives.
- Zoom to 200% without loss of function. No horizontal page scroll on mobile.
- Respect `prefers-reduced-motion` and `prefers-color-scheme`.

---

## 13. Writing the interface

- Write from the user's perspective in plain language. Say "Notifications", not "Webhook config".
- Use active voice and sentence case. Buttons say what will happen: "Save changes", not "Submit".
- Keep one name for one action across the whole flow. If the button says "Publish", the toast says "Published".
- Describe what something is or does. Do not sell it.
- Errors explain what went wrong and what to do next. Empty states invite action.
- Each text element does one job. Cut filler.

---

## 14. Engineering conventions

- **Follow the project's existing stack and patterns first.** If starting fresh, default to React + TypeScript + Tailwind CSS + shadcn/ui (Radix primitives) + TanStack Table + TanStack Query + lucide-react icons.
- **Components:**
  - Functional components with hooks.
  - Small and single-responsibility.
  - Typed props with sensible defaults.
  - Prefer composition over many boolean props.
  - Co-locate styles, tests, and stories.
- **Separate data from presentation.** Fetching and transformation live in hooks or server code. Presentational components receive typed props.
- **State:** keep it local, lift only when needed, and use context for light global state (theme, user). Keep filters in the URL.
- **Next.js (App Router):**
  - Server Components by default.
  - Add `"use client"` only for interactive pieces (charts, tables with state).
  - Use `loading.tsx` and `error.tsx` per route segment.
  - Load heavy charts with `next/dynamic`.
  - Use `next/font` and `next/image`.
- **Performance:** virtualize long lists, memoize only at measured hot paths, debounce search and filter inputs, code-split routes.
- **Icons:** one icon set, consistent stroke width. Never use emoji as UI icons.
- **CSS hygiene:** watch selector specificity so classes do not cancel each other out, especially padding and margin between sections.
- **Suggested structure:**

```
src/
  components/
    ui/            primitives (Button, Input, Badge, Card...)
    dashboard/     shell, Sidebar, Topbar, KpiCard, ChartCard, DataTable
  features/<name>/ feature-specific components, hooks, types
  lib/             formatters, utils, api client
  styles/          tokens.css, globals.css
```

---

## 15. Self-critique checklist (run before presenting)

- [ ] Can a first-time viewer tell the screen's main message in 5 seconds?
- [ ] Is there one memorable design element, with the rest kept quiet?
- [ ] Do all colors, sizes, radii, and durations come from tokens?
- [ ] Do numbers use tabular figures, units, and a comparison period?
- [ ] Are loading, empty, error, and stale states designed for every data widget?
- [ ] Does it work at 360px, 768px, and 1440px widths?
- [ ] Is every interactive element keyboard reachable with visible focus?
- [ ] Does contrast pass in both light and dark themes?
- [ ] Is information conveyed by more than color alone?
- [ ] Is the copy specific, in plain language, with consistent action names?
- [ ] Did I remove one decoration that did not serve the user?

---

## 16. Anti-patterns to avoid

- Rows of identical cards with the same radius, shadow, and gradient accent.
- Placeholder content ("Lorem ipsum", "Metric 1", "$1,234").
- Decorative charts that have no axes, units, or context.
- Pie charts with many slices, 3D charts, and rainbow palettes.
- Hover-only information that touch users cannot reach.
- Spinners that block the whole page.
- Color as the only status indicator.
- Hard-coded colors and magic numbers inside components.
- Entrance animations on every element.
- Centered body text in dense data screens.
- Tiny low-contrast gray text for important values.

---

## 17. How to respond

1. Start with the short design plan (section 3) and any assumptions, in a few lines.
2. Provide the code: complete, typed, and runnable in the project's stack.
3. Finish with a brief note on key design decisions, accessibility considerations, and what to tweak next. Keep it concise.