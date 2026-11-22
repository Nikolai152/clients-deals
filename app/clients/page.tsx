import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import DeleteClientButton from "@/features/clients/delete-client-button";
import type { Prisma } from "@/generated/prisma/client";
import Pagination from "@/components/pagination";
import SortableTableHeader from "@/components/sortable-table-header";
import ColumnVisibilityMenu from "@/components/column-visibility-menu";

export default async function ClientsPage({
  searchParams,
}: {
  searchParams: Promise<{
    name?: string | string[];
    code?: string | string[];
    page?: string | string[];
    sort?: string | string[];
    direction?: string | string[];
    columns?: string | string[];
    columnsConfigured?: string | string[];
  }>;
}) {
  await requireUser();

  const params = await searchParams;

  const name = typeof params.name === "string" ? params.name.trim() : "";
  const code = typeof params.code === "string" ? params.code.trim() : "";
  const hasFilters = Boolean(name || code);
  const sort = params.sort === "name" || params.sort === "code" ? params.sort : "id";
  const direction = params.direction === "desc" ? "desc" : "asc";

  const columnOptions = [
    { value: "id", label: "ID" },
    { value: "name", label: "Наименование" },
    { value: "code", label: "Код" },
    { value: "actions", label: "Действия" },
  ];
  const columnsConfigured = params.columnsConfigured === "1";

  const requestedColumns =
    typeof params.columns === "string" ? [params.columns] : (params.columns ?? []);

  const visibleColumns = columnOptions
    .map((column) => column.value)
    .filter((column) => !columnsConfigured || requestedColumns.includes(column));

  const pageSize = 10;
  const pageText = typeof params.page === "string" ? params.page : "";
  const parsedPage = /^[1-9]\d*$/.test(pageText) ? Number(pageText) : 1;
  const requestedPage = Number.isSafeInteger(parsedPage) ? parsedPage : 1;

  const where: Prisma.ClientWhereInput = {
    name: {
      contains: name,
      mode: "insensitive",
    },
    code: {
      contains: code,
      mode: "insensitive",
    },
  };

  const totalClients = await prisma.client.count({ where });
  const totalPages = Math.max(1, Math.ceil(totalClients / pageSize));
  const currentPage = Math.min(requestedPage, totalPages);

  const orderBy: Prisma.ClientOrderByWithRelationInput[] = [{ [sort]: direction }];

  if (sort !== "id") {
    orderBy.push({ id: "asc" });
  }

  const clients = await prisma.client.findMany({
    where,
    select: {
      id: true,
      name: true,
      code: true,
    },
    orderBy,
    skip: (currentPage - 1) * pageSize,
    take: pageSize,
  });

  function getPageHref(
    page: number,
    sortField: "id" | "name" | "code" = sort,
    sortDirection: "asc" | "desc" = direction,
  ) {
    const query = new URLSearchParams();

    if (columnsConfigured) {
      query.set("columnsConfigured", "1");

      for (const column of visibleColumns) {
        query.append("columns", column);
      }
    }

    if (name) {
      query.set("name", name);
    }

    if (code) {
      query.set("code", code);
    }

    query.set("page", String(page));
    query.set("sort", sortField);
    query.set("direction", sortDirection);

    return `/clients?${query.toString()}`;
  }

  function getSortHref(field: "id" | "name" | "code") {
    const nextDirection = sort === field && direction === "asc" ? "desc" : "asc";

    return getPageHref(1, field, nextDirection);
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <Link
        href="/"
        className="text-sm text-slate-600 underline underline-offset-4 hover:text-slate-900"
      >
        На главную
      </Link>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight">Клиенты</h1>

      <Link
        href="/clients/new"
        className="mt-4 inline-block rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
      >
        Добавить клиента
      </Link>

      <form action="/clients" method="get" className="mt-6 flex flex-wrap items-end gap-4">
        {columnsConfigured && (
          <>
            <input type="hidden" name="columnsConfigured" value="1" />

            {visibleColumns.map((column) => (
              <input key={column} type="hidden" name="columns" value={column} />
            ))}
          </>
        )}
        <input type="hidden" name="sort" value={sort} />
        <input type="hidden" name="direction" value={direction} />
        <div>
          <label htmlFor="filter-name" className="mb-2 block text-sm font-medium">
            Наименование
          </label>
          <input
            key={name}
            id="filter-name"
            name="name"
            type="search"
            defaultValue={name}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-600"
          />
        </div>

        <div>
          <label htmlFor="filter-code" className="mb-2 block text-sm font-medium">
            Код
          </label>
          <input
            key={code}
            id="filter-code"
            name="code"
            type="search"
            defaultValue={code}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-600"
          />
        </div>

        <button
          type="submit"
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          Найти
        </button>

        <Link
          href="/clients"
          className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-100"
        >
          Сбросить
        </Link>
      </form>

      <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-600">Найдено клиентов: {totalClients}</p>

        <ColumnVisibilityMenu
          action="/clients"
          columns={columnOptions}
          selectedColumns={visibleColumns}
          hiddenFields={{
            name,
            code,
            sort,
            direction,
            page: String(currentPage),
          }}
        />
      </div>

      {visibleColumns.length === 0 ? (
        <p className="mt-6 text-slate-600">Все колонки скрыты. Выберите колонки для отображения.</p>
      ) : clients.length === 0 ? (
        <p className="mt-6 text-slate-600">
          {hasFilters ? "Клиенты не найдены." : "Клиентов пока нет."}
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Справочник клиентов</caption>

            <thead className="bg-slate-100">
              <tr>
                {visibleColumns.includes("id") && (
                  <SortableTableHeader
                    label="ID"
                    href={getSortHref("id")}
                    direction={sort === "id" ? direction : undefined}
                  />
                )}

                {visibleColumns.includes("name") && (
                  <SortableTableHeader
                    label="Наименование"
                    href={getSortHref("name")}
                    direction={sort === "name" ? direction : undefined}
                  />
                )}

                {visibleColumns.includes("code") && (
                  <SortableTableHeader
                    label="Код"
                    href={getSortHref("code")}
                    direction={sort === "code" ? direction : undefined}
                  />
                )}

                {visibleColumns.includes("actions") && (
                  <th scope="col" className="px-4 py-3 font-medium">
                    Действия
                  </th>
                )}
              </tr>
            </thead>

            <tbody>
              {clients.map((client) => (
                <tr key={client.id} className="border-t border-slate-200">
                  {visibleColumns.includes("id") && <td className="px-4 py-3">{client.id}</td>}

                  {visibleColumns.includes("name") && (
                    <td className="px-4 py-3">
                      <Link
                        href={`/clients/${client.id}`}
                        className="font-medium underline underline-offset-4 hover:text-slate-600"
                      >
                        {client.name}
                      </Link>
                    </td>
                  )}

                  {visibleColumns.includes("code") && <td className="px-4 py-3">{client.code}</td>}

                  {visibleColumns.includes("actions") && (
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
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        previousHref={currentPage > 1 ? getPageHref(currentPage - 1) : undefined}
        nextHref={currentPage < totalPages ? getPageHref(currentPage + 1) : undefined}
        label="Страницы списка клиентов"
      />
    </main>
  );
}
