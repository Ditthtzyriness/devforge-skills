---
name: frontend-engineering
description: Build accessible, responsive and resilient frontend interfaces with maintainable components and reliable state handling. Use for React, Vue, Svelte or framework-neutral UI tasks.
license: MIT
---
# Frontend engineering

## Workflow
1. Inspect framework, routes, package scripts, design tokens, component patterns and supported browsers. Preserve the stack unless change is justified.
2. Identify user journeys, content hierarchy, loading/empty/error/success states and responsive breakpoints.
3. Define semantic structure: headings, landmarks, labels, buttons, links, forms and reading order.
4. Implement layout with reusable tokens and components. Prefer CSS layout primitives over brittle absolute positioning.
5. Model state explicitly. Separate server state, local UI state and URL state; handle pending, error and stale states.
6. Validate forms on client and server. Provide accessible errors and preserve user input.
7. Optimize assets and rendering based on measurement; avoid unnecessary dependencies and hydration work.
8. Test keyboard navigation, focus visibility, screen-reader names, reduced motion and narrow viewports.

## Quality bar
Target WCAG 2.2 AA where practical. Verify contrast, focus, labels, reflow and keyboard interaction. Use responsive images and reserve dimensions to reduce layout shift. Avoid clickable divs when native controls work. Respect reduced-motion preferences. Never expose secrets in client bundles.

## Verification
Run formatter, type checks, lint, unit/component tests and production build. Test representative mobile and desktop sizes and inspect browser console/network failures.

## Anti-patterns
Avoid one giant component, arbitrary pixel-only layouts, inaccessible custom controls, fake loading indicators and animation that blocks task completion.
