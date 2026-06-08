import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/money";
import AddToCartButton from "@/components/AddToCartButton";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const product = await prisma.product.findUnique({ where: { slug } });

  if (!product) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <Link
        href="/"
        className="mb-6 inline-block text-sm text-slate-500 hover:text-indigo-600"
      >
        ← Retour au catalogue
      </Link>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="flex h-80 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 text-[10rem]">
          {product.image}
        </div>

        <div className="flex flex-col">
          <span className="text-sm font-medium uppercase tracking-wide text-indigo-600">
            {product.category}
          </span>
          <h1 className="mt-2 text-3xl font-bold">{product.name}</h1>
          <p className="mt-4 text-3xl font-bold text-indigo-700">
            {formatPrice(product.price)}
          </p>
          <p className="mt-4 leading-relaxed text-slate-600">
            {product.description}
          </p>

          <p className="mt-4 text-sm text-slate-500">
            {product.stock > 0 ? (
              <span className="text-emerald-600">
                ● En stock ({product.stock} disponibles)
              </span>
            ) : (
              <span className="text-rose-600">● Rupture de stock</span>
            )}
          </p>

          <div className="mt-8">
            <AddToCartButton
              product={{
                id: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                image: product.image,
              }}
              className="w-full py-3 text-lg sm:w-auto sm:px-10"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
