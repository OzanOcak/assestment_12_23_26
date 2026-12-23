# PLP Assignment

## Setup

npm install && npm run dev → http://localhost:3000

## AI tools

DeepSeek (I needed to be faster)

## Search and category

- Category buttons in `FilterBar.tsx` filter by `product.category`; "All" clears the filter. No page refresh.
- Search input filters by `product.title` (case-insensitive). The two filters combine with `&&`.
- Changing either filter resets `visibleCount` to 8 in the event handler.

## Loading / error / empty

- Loading: `if (loading)` branch in `page.tsx`.
- Error: `if (error)` branch set from the fetch `catch`; `r.ok` check throws on HTTP failures.
- Empty: `if (filtered.length === 0)` shows "No products found."

## Known limitations

- Row size fixed at 4 logically; banner position not viewport-column-aware
- Infinite scroll is client-side slicing (API has no offset param)
- Banner hidden when filtered set is shorter than afterRow \* 4
