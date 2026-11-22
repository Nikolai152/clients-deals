import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AppNavigation from "@/components/app-navigation";

const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "UTC",
});

export default async function DealPage({ params }: { params: Promise<{ id: string }> }) {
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
      description: true,
      client: {
        select: {
          id: true,
          name: true,
          code: true,
        },
      },
    },
  });

  if (!deal) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <AppNavigation />

      <Link
        href="/deals"
        className="mt-6 inline-block text-sm text-slate-600 underline underline-offset-4 hover:text-slate-900"
      >
        К списку сделок
      </Link>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight">Сделка {deal.number}</h1>

      <dl className="mt-6 grid max-w-2xl grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-4 rounded-lg border border-slate-200 bg-white p-6">
        <dt className="font-medium">ID</dt>
        <dd>{deal.id}</dd>

        <dt className="font-medium">Дата</dt>
        <dd>{dateFormatter.format(deal.date)}</dd>

        <dt className="font-medium">Номер</dt>
        <dd className="break-words">{deal.number}</dd>

        <dt className="font-medium">Сумма</dt>
        <dd className="tabular-nums">{deal.amount.toFixed(2)}</dd>

        <dt className="font-medium">Клиент</dt>
        <dd className="break-words">
          <Link
            href={`/clients/${deal.client.id}`}
            className="underline underline-offset-4 hover:text-slate-600"
          >
            {deal.client.name} — {deal.client.code}
          </Link>
        </dd>

        <dt className="font-medium">Описание</dt>
        <dd className="break-words whitespace-pre-wrap">{deal.description ?? "—"}</dd>
      </dl>
    </main>
  );
}
