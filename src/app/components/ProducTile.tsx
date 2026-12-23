import type { Product } from "@/types/product";

export default function ProductTile({ product }: { product: Product }) {
  return (
    <div className="border rounded p-3 flex flex-col h-full">
      <div className="h-40 flex items-center justify-center mb-2">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-40 object-contain"
        />
      </div>
      <h3 className="text-sm font-medium line-clamp-2 mb-1">{product.title}</h3>
      <p className="text-sm font-bold mb-1">${product.price.toFixed(2)}</p>
      <p className="text-xs text-gray-600 mb-2">
        ★ {product.rating.rate} ({product.rating.count})
      </p>
      <button className="mt-auto bg-black text-white text-sm py-1 rounded">
        Add to Cart
      </button>
    </div>
  );
}
