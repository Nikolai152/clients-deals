import Link from "next/link";
import DealForm from "@/features/deals/deal-form";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AppNavigation from "@/components/app-navigation";

export default async function NewDealPage() {
  await requireUser();

  const clients = await prisma.client.findMany({
    select: {
      id: true,
      name: true,
      code: true,
    },
    orderBy: {
      name: "asc",
    },
  });

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <AppNavigation />

      <h1 className="mt-6 text-3xl font-semibold tracking-tight">Новая сделка</h1>

      {clients.length === 0 ? (
        <div className="mt-6">
          <p className="text-slate-600">Для создания сделки сначала добавьте клиента.</p>

          <Link
            href="/clients/new"
            className="mt-4 inline-block text-sm font-medium underline underline-offset-4"
          >
            Добавить клиента
          </Link>

          <Link
            href="/deals"
            className="ml-4 inline-block text-sm text-slate-600 underline underline-offset-4"
          >
            К списку сделок
          </Link>
        </div>
      ) : (
        <DealForm clients={clients} />
      )}
    </main>
  );
}
