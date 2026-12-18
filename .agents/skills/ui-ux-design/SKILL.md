---
name: ui-ux-design
description: >-
  Senior Product Design and UI/UX engineering system for ScienceKH, combining ScienceKH's
  7 Foundational UI Principles with pro-grade UI/UX design system discipline (inspired by
  nextlevelbuilder/ui-ux-pro-max-skill). Use whenever building, redesigning, or refining
  interfaces, components, navigation flows, and mobile/desktop layouts.
---

# UI/UX Engineering & Design System Skill

Whenever designing, building, or refactoring any ScienceKH interface, follow the **Design-System-First Workflow**, enforce **Pro Engineering Rules**, and verify against the **Pre-Delivery Audit**.

---

## Phase 1: Design-System-First Reasoning (Before Writing JSX)

Never guess inline colors or one-off styles for a screen. Before coding:
1. **Define Page Purpose & Primary Action:** State the single primary student outcome (e.g., launch simulation, continue unit, solve exam set).
2. **Anchor to Design Tokens (`src/index.css`):**
   - Primary Accent: `#059669` (Emerald — learning progression, primary CTAs, active states)
   - Canvas / Surfaces: `#F8FAFC` background, `#FFFFFF` elevated cards (`dark:bg-slate-900`), `#E5EAF0` hairline borders (`dark:border-slate-800`)
   - Text Ink: `#111827` / `slate-900` primary, `#64748B` / `slate-500` secondary
3. **Establish Anti-Patterns for the View:** Explicitly reject generic AI UI clichés (`Sparkles`, `Bot`, `Wand2`, decorative emojis in headings/controls, loud multi-stop neon gradients, gratuitous floating badges).

---

## Phase 2: The 7 Foundational UI Principles

### 1. Hierarchy
- One clear primary CTA per view; secondary actions must be visually subdued.
- Strong typographic scale (`font-display font-black` headers, uppercase `text-[11px]` section tags, `leading-relaxed` body copy).
- Surface high-value student context (active lesson, current grade lab, next study action) before secondary archives.

### 2. Progressive Disclosure
- Break complex workflows (multi-step labs, grade switching, multi-tab guides, quizzes) into sequenced steps.
- Always show step position or completion progress (e.g., `Step 2 of 5` or `3/12 lessons`).
- Keep formulas, hints, and extended pedagogical notes inside collapsible tabs or drawers until needed.

### 3. Consistency
- Unified tactile push-down buttons (`border-b-[5px] active:border-b-0 active:translate-y-1` on mobile learning actions; crisp `rounded-xl` / `rounded-2xl` on desktop workspace cards).
- Unified surface borders (`border-[#E5EAF0] dark:border-slate-800`) and card radii (`rounded-2xl` / `rounded-3xl`).
- Strict semantic color mapping: Emerald = progress/primary, Amber = XP/trophies, Orange = streak flame, Rose = hearts/errors.

### 4. Contrast
- Light-mode body text and controls must meet **WCAG 2.1 AA (≥ 4.5:1)**; large display text ≥ 3:1.
- Dark mode must preserve clear separation between canvas (`bg-slate-950` / `bg-background`), primary cards (`bg-slate-900`), and nested inset panels (`bg-slate-800/60`).

### 5. Accessibility & Multilingual Khmer Safety
- Minimum touch target size of **44×44px** on all mobile controls.
- Khmer text must use `leading-relaxed` or `leading-loose` so subscripts (ជើង) and upper diacritics never clip.
- Decorative icons inside labeled buttons/badges should stay subtle and never crowd text; all icon-only buttons require `aria-label`.

### 6. Proximity
- Group related status capsules together cleanly (e.g., Streak / XP / Hearts; Grade / Subject / Duration) without repeating identical widgets in both center content and sidebars.
- Keep tighter spacing inside cards (`gap-2` / `gap-3`) than between distinct sections (`space-y-5` / `space-y-6`).

### 7. Alignment & Responsive Grid
- Adhere strictly to the 4px/8px spacing rhythm (`gap-2`, `gap-3`, `gap-4`, `gap-6`).
- Guarantee safe-area clearance (`pt-safe-top`, `pb-safe`) and mobile bottom navigation clearance (`pb-32` to `pb-36`).
- Verify clean responsive behavior across `375px` (mobile), `768px` (tablet), `1024px` (small laptop), and `1440px` (desktop).

---

## Phase 3: Pro Engineering Rules (`ui-ux-pro-max` Discipline)

1. **Vector Icons Only (Zero Emoji Controls):** Never use emojis (`🎨`, `🚀`, `⚙️`, `👋`, `🎯`, `🤖`) for navigation, buttons, settings, headings, or status badges—they vary across OS fonts and ignore theme tokens. Always use crisp Lucide SVG icons (`GraduationCap`, `FlaskConical`, `BookOpen`, `Trophy`, `Layers`, `Compass`).
2. **Cursor & Explicit States:** Every clickable `<button>`, `<Link>`, or interactive card must include `cursor-pointer` and explicit hover, focus-visible, active, and disabled states.
3. **Stable Transitions & Motion:** Transitions should run smoothly in `150–300ms`. Never use hover styles that trigger layout shifts (avoid changing padding/border-width on hover). Respect `prefers-reduced-motion`.
4. **Structured Z-Index Scale:** Maintain disciplined stacking layers rather than arbitrary `z-[9999]` values: base content (`z-0`), sticky headers/sidebars (`z-10`–`z-20`), dropdowns/popovers (`z-30`–`z-40`), dialogs/sheets (`z-50`), toasts/notifications above modals.
5. **Resilient Text & Chip Reflow:** Prevent horizontal overflow (`overflow-x-hidden`), guard long Khmer/English titles with `min-w-0` + `truncate` or clean multi-line wrapping, and give pills `whitespace-nowrap` where line breaks would look broken.

---

## Phase 4: Pre-Delivery UI/UX Checklist

Before finishing any UI change:
- [ ] **No AI tells or emoji controls:** Zero `Sparkles`, `Bot`, `Wand2`, or raw emoji navigation/header badges.
- [ ] **Design token fidelity:** Uses ScienceKH tokens (`#059669`, `#F8FAFC`, `#FFFFFF`, `#E5EAF0`) with clean dark mode parity.
- [ ] **Contrast & Focus:** ≥ 4.5:1 text contrast and visible keyboard focus states.
- [ ] **Interactive polish:** `cursor-pointer`, smooth `150–300ms` transitions, no hover layout jitter, ≥ 44×44px mobile hit targets.
- [ ] **Multi-breakpoint & Khmer check:** Verified across `375px` mobile through `1440px` desktop with unclipped Khmer diacritics (`leading-relaxed`).
