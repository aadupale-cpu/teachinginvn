# Spec Plan: 2026-12-17-extend-the-latest-merged-work-in

## Goal
Add end-to-end user-facing polish to the teachinginvn app including loading states, error boundaries, toast notifications, form validation feedback, and accessibility improvements across all existing sections.

## Target Files
- `src/App.js`
- `src/components/ErrorBoundary.jsx`
- `src/components/ToastProvider.jsx`
- `src/components/LoadingSpinner.jsx`
- `src/hooks/useToast.js`
- `src/styles/polish.css`

## Execution Checklist (For Baiken)
- [ ] 1. Step 1: Create src/components/ErrorBoundary.jsx with class component catching render errors, showing friendly fallback with retry button, and logging to console
- [ ] 2. Step 2: Create src/hooks/useToast.js with createContext, Provider, and typed showToast(options: {type: 'success'|'error'|'info'|'warning', message: string, duration?: number})
- [ ] 3. Step 3: Create src/components/ToastProvider.jsx rendering toast container with ARIA live region, slide-in animations, and auto-dismiss timer
- [ ] 4. Step 4: Create src/components/LoadingSpinner.jsx with three exports: LoadingSpinner (inline), LoadingOverlay (full-screen), SkeletonCard (content placeholder)
- [ ] 5. Step 5: Create src/styles/polish.css with: focus-visible rings, @media (prefers-reduced-motion), toast keyframes, loading pulse, error text styles, form invalid states, and section spacing
- [ ] 6. Step 6: Modify src/App.js to import ErrorBoundary, ToastProvider, LoadingSpinner, SkeletonCard, useToast; wrap content; add simulated async loading to each section with toast feedback on complete/error
- [ ] 7. Step 7: Add import './styles/polish.css' to src/App.js (or index.css) to activate polish styles

## Verification Gate (For Yuzuriha)
- Command: `cd teachinginvn && npm run build 2>&1 | head -50`
