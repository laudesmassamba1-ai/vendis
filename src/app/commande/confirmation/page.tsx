import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/money";

export const dynamic = "force-dynamic";

export default async function ConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  const orderId = id ? Number(id) : NaN;

  const order = Number.isInteger(orderId)
    ? await prisma.order.findUnique({
        where: { id: orderId },
        include: { items: true },
      })
    : null;

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Commande introuvable</h1>
        <Link
          href="/"
          className="mt-6 inline-block rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
        >
          Retour à la boutique
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <p className="text-6xl">🎉</p>
        <h1 className="mt-4 text-3xl font-bold text-emerald-800">
          Merci pour votre commande !
        </h1>
        <p className="mt-2 text-emerald-700">
          Votre commande <span className="font-bold">#{order.id}</span> a bien
          été enregistrée.
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold">Détails de la commande</h2>
        <p className="text-sm text-slate-500">
          Livraison à <span className="font-medium">{order.customer}</span> —{" "}
          {order.address}
        </p>
        <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
          {order.items.map((item) => (
            <li key={item.id} className="flex justify-between text-sm">
              <span className="text-slate-600">
                {item.name}{" "}
                <span className="text-slate-400">×{item.quantity}</span>
              </span>
              <span className="font-medium">
                {formatPrice(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-slate-200 pt-4 text-lg font-bold">
          <span>Total payé</span>
          <span>{formatPrice(order.total)}</span>
        </div>
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/"
          className="inline-block rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
        >
          Continuer mes achats
        </Link>
      </div>
    </div>
  );
}
