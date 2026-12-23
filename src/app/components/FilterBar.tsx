"use client";

type Props = {
  categories: string[];
  activeCategory: string | null;
  onCategoryChange: (c: string | null) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
};

export default function FilterBar({
  categories,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
}: Props) {
  return (
    <div className="mb-4 space-y-2">
      <input
        type="text"
        placeholder="Search by product name…"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="border px-2 py-1 w-full max-w-md"
      />

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onCategoryChange(null)}
          className={`border px-2 py-1 ${activeCategory === null ? "font-bold" : ""}`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => onCategoryChange(c)}
            className={`border px-2 py-1 ${activeCategory === c ? "font-bold" : ""}`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
