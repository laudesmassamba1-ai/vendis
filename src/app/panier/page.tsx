"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/money";

export default function CartPage() {
  const { items, setQuantity, removeItem, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="text-6xl">🛒</p>
        <h1 className="mt-4 text-2xl font-bold">Votre panier est vide</h1>
        <p className="mt-2 text-slate-500">
          Parcourez le catalogue et ajoutez vos produits préférés.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
        >
          Voir le catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold">Mon panier ({totalItems})</h1>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4"
          >
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-4xl">
              {item.image}
            </div>

            <div className="flex-1">
              <Link
                href={`/produit/${item.slug}`}
                className="font-semibold hover:text-indigo-600"
              >
                {item.name}
              </Link>
              <p className="text-sm text-slate-500">
                {formatPrice(item.price)} l&apos;unité
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setQuantity(item.id, item.quantity - 1)}
                className="h-8 w-8 rounded-lg border border-slate-300 text-lg leading-none hover:bg-slate-100"
                aria-label="Diminuer la quantité"
              >
                −
              </button>
              <span className="w-8 text-center font-medium">
                {item.quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(item.id, item.quantity + 1)}
                className="h-8 w-8 rounded-lg border border-slate-300 text-lg leading-none hover:bg-slate-100"
                aria-label="Augmenter la quantité"
              >
                +
              </button>
            </div>

            <div className="w-24 text-right font-bold">
              {formatPrice(item.price * item.quantity)}
            </div>

            <button
              type="button"
              onClick={() => removeItem(item.id)}
              className="text-slate-400 transition hover:text-rose-500"
              aria-label="Retirer du panier"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-end gap-4 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex w-full max-w-xs items-center justify-between text-lg">
          <span className="font-medium text-slate-600">Total</span>
          <span className="text-2xl font-bold">{formatPrice(totalPrice)}</span>
        </div>
        <Link
          href="/commande"
          className="w-full max-w-xs rounded-full bg-indigo-600 px-6 py-3 text-center font-semibold text-white transition hover:bg-indigo-700"
        >
          Passer la commande
        </Link>
      </div>
    </div>
  );
}
