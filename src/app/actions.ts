"use server";

import { prisma } from "@/lib/prisma";

export type CheckoutInput = {
  customer: string;
  email: string;
  address: string;
  items: { id: number; quantity: number }[];
};

export type CheckoutResult =
  | { ok: true; orderId: number }
  | { ok: false; error: string };

export async function createOrder(
  input: CheckoutInput,
): Promise<CheckoutResult> {
  const customer = input.customer?.trim();
  const email = input.email?.trim();
  const address = input.address?.trim();

  if (!customer || !email || !address) {
    return { ok: false, error: "Tous les champs sont obligatoires." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Adresse e-mail invalide." };
  }

  if (!input.items || input.items.length === 0) {
    return { ok: false, error: "Votre panier est vide." };
  }

  // Re-fetch products from DB so we never trust client-supplied prices.
  const ids = input.items.map((i) => i.id);
  const products = await prisma.product.findMany({
    where: { id: { in: ids } },
  });

  const lineItems = input.items
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      if (!product) return null;
      const quantity = Math.max(1, Math.floor(item.quantity));
      return {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  if (lineItems.length === 0) {
    return { ok: false, error: "Aucun produit valide dans le panier." };
  }

  const total = lineItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const order = await prisma.order.create({
    data: {
      customer,
      email,
      address,
      total,
      items: { create: lineItems },
    },
  });

  return { ok: true, orderId: order.id };
}
