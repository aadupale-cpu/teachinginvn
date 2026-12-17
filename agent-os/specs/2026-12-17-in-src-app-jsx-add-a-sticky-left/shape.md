# Shape: 2026-12-17-in-src-app-jsx-add-a-sticky-left

## Original Request
In src/App.jsx, add a sticky left sidebar (desktop) / bottom drawer (mobile) rendering a Table of Contents with the four IMRAD section IDs. Highlight the active section via IntersectionObserver on each <section id="intro|methods|results|discussion">. Persist scroll position in sessionStorage. Ensure the sidebar collapses to a hamburger button < 768px. Use existing CSS variables for colors; add no new dependencies.

## Clarified Goal
Add a responsive Table of Contents sidebar (desktop sticky left, mobile bottom drawer) with IntersectionObserver-based active section highlighting and sessionStorage scroll persistence to src/App.jsx

## Constraints & Notes
Existing sections in App.jsx: Introduction (id=intro), Methods (id=methods), Results (id=results), Discussion (id=discussion). Use CSS variables already defined in the project. No new dependencies allowed. Ensure hamburger button only visible <768px via CSS media query. Sidebar should be sticky top-0 left-0 h-screen on desktop. Drawer should be fixed bottom-0 left-0 right-0 on mobile with slide-up animation.
