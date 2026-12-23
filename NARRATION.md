# PLP Assignment — Session Narration

(Screen recording audio failed to capture; this file covers the spoken walkthrough.)

## INTRODUCTION

Hi, I'm [name]. I built this Product Listing Page with Next.js, React and
TypeScript, using DeepSeek as my AI agent. I chose DeepSeek because I wanted
to move fast within the time limit.

## APPROACH

I started by checking the Fake Store API. It returns 20 products, and it has
no offset pagination — /products?limit=N always returns the first N. So I
decided to fetch all 20 products once and do filtering and infinite scroll
on the client side. That's simpler and avoids faking server pagination.

I also considered TanStack Query and decided against it. There's no server
pagination to drive useInfiniteQuery, no mutations, no shared cache — it
would just replace one fetch with a provider and extra config. The simpler
hook is the better engineering choice here.

## ARCHITECTURE

- page.tsx fetches all products once, holds category and search query state.
- FilterBar renders category buttons and the name search input. Both filters
  combine with &&. Changing either resets visibleCount to 8, done in the
  event handler rather than an effect.
- ProductGrid slices the visible products into logical rows of 4.
- Rich content: registry.tsx holds RICH_CONFIG (type + afterRow) and
  RICH_COMPONENTS (type to component map). PromoBanner is the one rich
  component. Changing afterRow moves the banner; adding a new type is one
  map entry plus one config entry.

## ISSUES I HIT AND FIXED

1. loading.tsx threw "default export is not a React component." I confirmed
   the file had export default and was in the right place; the page had
   become a client component, so loading.tsx was unused. I removed it and
   handle loading in page.tsx.
2. ESLint flagged setState inside an effect for the visibleCount reset. I
   moved the reset into the filter change handlers, which is the idiomatic
   fix.
3. I considered TanStack Query for infinite scroll and error handling, then
   backed it out: the API can't paginate server-side, so it would be
   simulating pagination. Slicing visibleCount is clearer.

## DEMO

- Products load, 8 at a time. Scroll reveals 8 → 16 → 20, then "End of
  results." No duplicates because it's always filtered.slice(0, visibleCount).
- Category buttons filter without refresh; "All" clears. Search filters by
  title. Both combine.
- Config demo: change afterRow from 2 to 1 in registry.tsx, save, banner
  moves after row 1 — no change to ProductGrid.tsx.

KNOWN LIMITATIONS

- Row size fixed at 4 logically; banner position is not viewport-column-aware.
- Infinite scroll is client-side slicing because the API has no offset param.
- Banner hidden when the filtered set is shorter than afterRow \* 4.
- No cart functionality (button inert, per requirements).
- Search by name is an extra filter beyond the required category filter.

## WITH MORE TIME

- Column-aware row sizing via matchMedia so the banner lands after the second
  visual row on mobile too.
- A second rich component type to prove the registry pattern.
- Virtualized list if the dataset grew.
