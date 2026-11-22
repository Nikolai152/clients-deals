import { notFound } from "next/navigation";
import { updateDeal } from "@/features/deals/actions";
import DealForm from "@/features/deals/deal-form";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AppNavigation from "@/components/app-navigation";

export default async function EditDealPage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();

  const { id } = await params;

  if (!/^[1-9]\d*$/.test(id)) {
    notFound();
  }

  const dealId = Number(id);

  if (!Number.isInteger(dealId) || dealId > 2147483647) {
    notFound();
  }

  const deal = await prisma.deal.findUnique({
    where: {
      id: dealId,
    },
    select: {
      id: true,
      date: true,
      number: true,
      amount: true,
      clientId: true,
      description: true,
    },
  });

  if (!deal) {
    notFound();
  }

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

  const updateDealWithId = updateDeal.bind(null, deal.id);

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <AppNavigation />

      <h1 className="mt-6 text-3xl font-semibold tracking-tight">Редактирование сделки</h1>

      <DealForm
        clients={clients}
        deal={{
          date: deal.date.toISOString().slice(0, 10),
          number: deal.number,
          amount: deal.amount.toFixed(2),
          clientId: deal.clientId,
          description: deal.description,
        }}
        action={updateDealWithId}
      />
    </main>
  );
}
