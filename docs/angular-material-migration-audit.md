# Angular v21 UI Standardization Audit

## Scope

This document captures Phase 1 analysis for safe, pixel-preserving migration toward Angular Material.

## Current UI Stack Snapshot

- Angular Material exists but is narrowly used.
- Tailwind utility classes are widely used for layout and styling.
- Custom SCSS design system (`ui-*`, `u-*`) is heavily used.
- Bootstrap usage is blocked and verified by `npm run verify:no-bootstrap`.

## Component Category Inventory

### 1) Already Material-based

- `src/app/common-component/ui-autocomplete/ui-autocomplete.component.html`
  - Uses `mat-form-field`, `matInput`, `mat-autocomplete`, `mat-option`.
- `src/app/shared/material/material.module.ts`
  - Exports Material modules for autocomplete/form-field/input.

### 2) Tailwind/custom UI-based

Representative pages/components:

- `src/app/module/public/landing-page/landing-page.component.html`
- `src/app/auth/login-page/login-page.component.html`
- `src/app/shared/components/dashboard-shell/dashboard-shell.component.html`
- `src/app/module/cooperate/ac-profile-page/ac-profile-page.component.html`
- `src/app/module/cooperate/member360-form-page/member360-form-page.component.html`
- `src/app/module/cooperate/committee-structure-page/committee-structure-page.component.html`
- `src/app/module/calendar/coop-week-calendar/coop-week-calendar.component.html`
- `src/app/module/reports-page/reports-page.component.html`
- `src/app/module/admin/admin-reporting-dashboard-page/admin-reporting-dashboard-page.component.html`
- `src/app/common-component/ui-input/ui-input.component.html`
- `src/app/common-component/ui-dialog/ui-dialog.component.html`

### 3) Mixed usage (Material + custom in same page)

These pages use Material directives/modules (`mat-*`) while most structure/styling remains custom:

- `src/app/module/cooperate/ac-dashboard-page/ac-dashboard-page.component.html`
- `src/app/module/cooperate/asset-management-page/asset-management-page.component.html`
- `src/app/module/cooperate/business-plan-page/business-plan-page.component.html`
- `src/app/module/cooperate/members-page/members-page.component.html`
- `src/app/module/cooperate/member360-form-page/member360-form-page.component.html`
- `src/app/module/cooperate/ac-profile-page/ac-profile-page.component.html`
- `src/app/module/cooperate/committee-structure-page/committee-structure-page.component.html`
- `src/app/shared/components/knowledge-management-page/knowledge-management-page.component.html`

## Repeated UI Patterns

- Buttons: `ui-btn`, `ui-btn-primary`, `ui-btn-outline-*` (`src/assets/scss/components/_buttons.scss`)
- Inputs/filter controls: `filter-toolbar`, `filter-select`, `ui-form-control` (`src/assets/scss/components/_forms.scss`)
- Cards and badges: `ui-card`, `ui-badge`, `stat-card` (`src/assets/scss/components/_cards.scss`, `_badges.scss`)
- Tables: custom table styles with utility-class striping/hover patterns.
- Modals/drawers: custom fixed overlay + slide panel patterns in multiple cooperate pages.

## Rule Compliance Gaps Relevant to Migration

- `@HostListener` still appears in:
  - `src/app/shared/components/dashboard-shell/dashboard-shell.component.ts`
  - `src/app/module/cooperate/member360-form-page/member360-form-page.component.ts`
- `[ngClass]` still appears in:
  - `src/app/module/cooperate/ac-dashboard-page/components/dashboard-metric-cards.component.html`
  - `src/app/module/cooperate/member360-form-page/member360-form-page.component.html`
- Raw `<img>` appears in multiple pages and can be migrated to `NgOptimizedImage` where safe.

## Pixel-Parity Risk Matrix

### High risk

- `asset-management-page`
- `member360-form-page`
- `ac-dashboard-page`

Reason: dense dynamic tables, drawers, overlays, complex conditional class behavior.

### Medium risk

- `committee-structure-page`
- `ac-profile-page`

Reason: custom modal/drawer interactions and dynamic state-driven classes.

### Low risk

- Shared primitives and wrappers:
  - `ui-autocomplete`
  - `ui-input`
  - selected simple button-only screens

## Safe Migration Order (Recommended)

1. Shared primitives (`ui-autocomplete`, then `ui-input` wrapper strategy).
2. `members-page` (simple button/filter/table interactions).
3. `business-plan-page`.
4. `ac-profile-page`.
5. `committee-structure-page`.
6. `asset-management-page`.
7. `member360-form-page`.
8. `ac-dashboard-page`.

## Execution Guardrails

- Keep existing CSS classes and wrappers when applying Material directives.
- Validate after each page:
  - app compiles
  - no visual delta
  - no interaction regressions
- If exact parity is uncertain, keep existing structure and only apply internal Material enhancement.
