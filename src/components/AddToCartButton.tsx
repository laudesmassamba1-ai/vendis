"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import type { CartItem } from "@/lib/types";

export default function AddToCartButton({
  product,
  className = "",
}: {
  product: Omit<CartItem, "quantity">;
  className?: string;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleClick() {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`rounded-lg bg-indigo-600 px-4 py-2.5 font-semibold text-white transition hover:bg-indigo-700 active:scale-95 ${className}`}
    >
      {added ? "Ajouté ✓" : "Ajouter au panier"}
    </button>
  );
}
