"use client";

import { useMemo, useSyncExternalStore } from "react";
import { cartStore } from "@/lib/cart-store";
import type { CartItem } from "@/lib/types";

export function useCart() {
  const items = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot,
  );

  const totalItems = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items],
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items],
  );

  return {
    items,
    addItem: cartStore.addItem,
    removeItem: cartStore.removeItem,
    setQuantity: cartStore.setQuantity,
    clear: cartStore.clear,
    totalItems,
    totalPrice,
  };
}

export type { CartItem };
