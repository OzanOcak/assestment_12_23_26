"use client";

import { useEffect, useRef, useState } from "react";

import type { Product } from "@/types/product";
import FilterBar from "./components/FilterBar";
import ProductGrid from "./components/ProductGrid";

const PAGE_SIZE = 8;

export default function Page() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // fetch once
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(setProducts)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const categories = Array.from(new Set(products.map((p) => p.category)));
  const q = query.trim().toLowerCase();

  const filtered = products.filter((p) => {
    const matchesCategory = category === null || p.category === category;
    const matchesName = q === "" || p.title.toLowerCase().includes(q);
    return matchesCategory && matchesName;
  });

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  // sentinel + observer
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((n) => Math.min(n + PAGE_SIZE, filtered.length));
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, filtered.length]);

  if (loading) return <main className="p-6">Loading…</main>;
  if (error) return <main className="p-6 text-red-600">Error: {error}</main>;

  return (
    <main className="p-6">
      <FilterBar
        categories={categories}
        activeCategory={category}
        onCategoryChange={(c) => {
          setCategory(c);
          setVisibleCount(PAGE_SIZE);
        }}
        searchQuery={query}
        onSearchChange={(q) => {
          setQuery(q);
          setVisibleCount(PAGE_SIZE);
        }}
      />

      {filtered.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <>
          <ProductGrid products={visible} />
          {hasMore ? (
            <div ref={sentinelRef} className="h-10" />
          ) : (
            <p className="text-center text-sm text-gray-500 py-4">
              End of results
            </p>
          )}
        </>
      )}
    </main>
  );
}
