import type { Product } from "@/types/product";
import { RICH_CONFIG, RICH_COMPONENTS } from "./rich/registry";
import { Fragment } from "react/jsx-runtime";
import ProductTile from "./ProducTile";

const ROW_SIZE = 4; // logical row size, independent of viewport columns

export default function ProductGrid({ products }: { products: Product[] }) {
  // split into chunks of ROW_SIZE
  const rows: Product[][] = [];
  for (let i = 0; i < products.length; i += ROW_SIZE) {
    rows.push(products.slice(i, i + ROW_SIZE));
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {rows.map((row, rowIndex) => {
        // config insertion: afterRow is 1-based, rowIndex is 0-based
        const afterThisRow = RICH_CONFIG.filter(
          (c) => c.afterRow === rowIndex + 1,
        );

        return (
          <Fragment key={rowIndex}>
            {row.map((p) => (
              <ProductTile key={p.id} product={p} />
            ))}
            {afterThisRow.map((c, i) => {
              const Rich = RICH_COMPONENTS[c.type];
              return Rich ? <Rich key={`rich-${rowIndex}-${i}`} /> : null;
            })}
          </Fragment>
        );
      })}
    </div>
  );
}
