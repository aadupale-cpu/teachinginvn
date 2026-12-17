# Spec Plan: 2026-12-17-in-src-app-jsx-add-a-sticky-left

## Goal
Add a responsive Table of Contents sidebar (desktop sticky left, mobile bottom drawer) with IntersectionObserver-based active section highlighting and sessionStorage scroll persistence to src/App.jsx

## Target Files
- `src/App.jsx`

## Execution Checklist (For Baiken)
- [ ] 1. Step 1: Add TOC state (isOpen, activeSection, sections array) and sessionStorage scroll restoration in App component
- [ ] 2. Step 2: Implement IntersectionObserver hook/effect to track active section among #intro, #methods, #results, #discussion
- [ ] 3. Step 3: Add scroll handler to persist scrollY to sessionStorage
- [ ] 4. Step 4: Render desktop sidebar (sticky left, >=768px) with section links and active highlighting
- [ ] 5. Step 5: Render mobile hamburger button and bottom drawer (<768px) with same TOC links
- [ ] 6. Step 6: Add click handlers for smooth scroll to sections and drawer close on mobile
- [ ] 7. Step 7: Add inline styles using existing CSS variables (--color-bg, --color-text, --color-primary, --color-border, etc.) for sidebar, drawer, button, active link states

## Verification Gate (For Yuzuriha)
- Command: `node --check src/App.jsx`
