import Link from "next/link";
import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ categorie?: string }>;
}) {
  const { categorie } = await searchParams;

  const products = await prisma.product.findMany({
    where: categorie ? { category: categorie } : undefined,
    orderBy: { createdAt: "asc" },
  });

  const categories = await prisma.product.findMany({
    distinct: ["category"],
    select: { category: true },
    orderBy: { category: "asc" },
  });

  return (
    <div>
      <section className="bg-gradient-to-br from-indigo-600 to-violet-700 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
            La high-tech qui vous ressemble
          </h1>
          <p className="mt-4 max-w-xl text-lg text-indigo-100">
            Découvrez notre sélection de produits électroniques au meilleur prix.
            Livraison rapide et paiement sécurisé.
          </p>
          <a
            href="#catalogue"
            className="mt-6 inline-block rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 transition hover:bg-indigo-50"
          >
            Voir le catalogue
          </a>
        </div>
      </section>

      <section id="catalogue" className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <Link
            href="/"
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              !categorie
                ? "bg-indigo-600 text-white"
                : "bg-white text-slate-600 hover:bg-slate-100"
            }`}
          >
            Tout
          </Link>
          {categories.map((c) => (
            <Link
              key={c.category}
              href={`/?categorie=${encodeURIComponent(c.category)}`}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                categorie === c.category
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              {c.category}
            </Link>
          ))}
        </div>

        {products.length === 0 ? (
          <p className="py-12 text-center text-slate-500">
            Aucun produit dans cette catégorie.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
