"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <span className="text-2xl">🛍️</span>
          <span>
            Boutique<span className="text-indigo-600">Tech</span>
          </span>
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-indigo-600">
            Catalogue
          </Link>
          <Link href="/admin" className="hidden hover:text-indigo-600 sm:block">
            Admin
          </Link>
          <Link
            href="/panier"
            className="relative flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-white transition hover:bg-indigo-700"
          >
            <span>Panier</span>
            <span className="text-lg leading-none">🛒</span>
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-xs font-bold text-white">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
}
