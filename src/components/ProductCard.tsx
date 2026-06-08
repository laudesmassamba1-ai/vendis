import Link from "next/link";
import type { Product } from "@prisma/client";
import { formatPrice } from "@/lib/money";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <Link
        href={`/produit/${product.slug}`}
        className="flex h-44 items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 text-7xl transition group-hover:scale-105"
      >
        <span>{product.image}</span>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-xs font-medium uppercase tracking-wide text-indigo-600">
          {product.category}
        </span>
        <Link href={`/produit/${product.slug}`}>
          <h3 className="font-semibold leading-tight hover:text-indigo-600">
            {product.name}
          </h3>
        </Link>
        <p className="line-clamp-2 text-sm text-slate-500">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-lg font-bold">{formatPrice(product.price)}</span>
          <AddToCartButton
            product={{
              id: product.id,
              slug: product.slug,
              name: product.name,
              price: product.price,
              image: product.image,
            }}
            className="px-3 py-2 text-sm"
          />
        </div>
      </div>
    </div>
  );
}
