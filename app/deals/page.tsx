import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import DeleteDealButton from "@/features/deals/delete-deal-button";

const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "UTC",
});

export default async function DealsPage() {
  await requireUser();

  const deals = await prisma.deal.findMany({
    select: {
      id: true,
      date: true,
      number: true,
      amount: true,
      description: true,
      client: {
        select: {
          name: true,
        },
      },
    },
    orderBy: [{ date: "desc" }, { id: "desc" }],
  });

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <Link
        href="/"
        className="text-sm text-slate-600 underline underline-offset-4 hover:text-slate-900"
      >
        На главную
      </Link>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight">Сделки</h1>

      <Link
        href="/deals/new"
        className="mt-4 inline-block rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
      >
        Добавить сделку
      </Link>

      {deals.length === 0 ? (
        <p className="mt-6 text-slate-600">Сделок пока нет.</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Реестр сделок</caption>

            <thead className="bg-slate-100">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">
                  ID
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Дата
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Номер
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  Сумма
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Клиент
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Описание
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Действия
                </th>
              </tr>
            </thead>

            <tbody>
              {deals.map((deal) => (
                <tr key={deal.id} className="border-t border-slate-200">
                  <td className="px-4 py-3">{deal.id}</td>

                  <td className="whitespace-nowrap px-4 py-3">{dateFormatter.format(deal.date)}</td>

                  <td className="whitespace-nowrap px-4 py-3">
                    <Link
                      href={`/deals/${deal.id}`}
                      className="font-medium underline underline-offset-4 hover:text-slate-600"
                    >
                      {deal.number}
                    </Link>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums">
                    {deal.amount.toFixed(2)}
                  </td>
                  <td className="px-4 py-3">{deal.client.name}</td>
                  <td className="px-4 py-3">{deal.description ?? "—"}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/deals/${deal.id}/edit`}
                        className="inline-block rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium hover:bg-slate-100"
                      >
                        Редактировать
                      </Link>

                      <DeleteDealButton
                        deal={{
                          id: deal.id,
                          number: deal.number,
                        }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
