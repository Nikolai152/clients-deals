import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import DeleteClientButton from "@/features/clients/delete-client-button";

export default async function ClientsPage() {
  await requireUser();

  const clients = await prisma.client.findMany({
    select: {
      id: true,
      name: true,
      code: true,
    },
    orderBy: {
      id: "asc",
    },
  });

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <Link
        href="/"
        className="text-sm text-slate-600 underline underline-offset-4 hover:text-slate-900"
      >
        На главную
      </Link>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight">
        Клиенты
      </h1>

      <Link
        href="/clients/new"
        className="mt-4 inline-block rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
      >
        Добавить клиента
      </Link>

      {clients.length === 0 ? (
        <p className="mt-6 text-slate-600">Клиентов пока нет.</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Справочник клиентов</caption>

            <thead className="bg-slate-100">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">
                  ID
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Наименование
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Код
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Действия
                </th>
              </tr>
            </thead>

            <tbody>
              {clients.map((client) => (
                <tr key={client.id} className="border-t border-slate-200">
                  <td className="px-4 py-3">{client.id}</td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/clients/${client.id}`}
                      className="font-medium underline underline-offset-4 hover:text-slate-600"
                    >
                      {client.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{client.code}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/clients/${client.id}/edit`}
                        className="inline-block rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium hover:bg-slate-100"
                      >
                        Редактировать
                      </Link>

                      <DeleteClientButton
                        client={{
                          id: client.id,
                          name: client.name,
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
