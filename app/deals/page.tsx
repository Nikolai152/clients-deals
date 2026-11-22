import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import DeleteDealButton from "@/features/deals/delete-deal-button";
import type { Prisma } from "@/generated/prisma/client";
import Pagination from "@/components/pagination";
import SortableTableHeader from "@/components/sortable-table-header";
import ColumnVisibilityMenu from "@/components/column-visibility-menu";

const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "UTC",
});

export default async function DealsPage({
  searchParams,
}: {
  searchParams: Promise<{
    date?: string | string[];
    number?: string | string[];
    clientId?: string | string[];
    page?: string | string[];
    sort?: string | string[];
    direction?: string | string[];
    columns?: string | string[];
    columnsConfigured?: string | string[];
  }>;
}) {
  await requireUser();

  const params = await searchParams;

  const date = typeof params.date === "string" ? params.date.trim() : "";
  const number = typeof params.number === "string" ? params.number.trim() : "";
  const clientIdText = typeof params.clientId === "string" ? params.clientId.trim() : "";

  const hasFilters = Boolean(date || number || clientIdText);

  const sort =
    params.sort === "id" || params.sort === "number" || params.sort === "amount"
      ? params.sort
      : "date";

  const direction = params.direction === "asc" ? "asc" : "desc";

  const columnOptions = [
    { value: "id", label: "ID" },
    { value: "date", label: "Дата" },
    { value: "number", label: "Номер" },
    { value: "amount", label: "Сумма" },
    { value: "client", label: "Клиент" },
    { value: "description", label: "Описание" },
    { value: "actions", label: "Действия" },
  ];

  const columnsConfigured = params.columnsConfigured === "1";

  const requestedColumns =
    typeof params.columns === "string" ? [params.columns] : (params.columns ?? []);

  const visibleColumns = columnOptions
    .map((column) => column.value)
    .filter((column) => !columnsConfigured || requestedColumns.includes(column));

  let filterError: string | null = null;
  let dateFilter: Date | undefined;

  if (date) {
    if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(date) || date.startsWith("0000")) {
      filterError = "Укажите корректную дату фильтра.";
    } else {
      const parsedDate = new Date(`${date}T00:00:00.000Z`);

      if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) {
        filterError = "Укажите существующую дату.";
      } else {
        dateFilter = parsedDate;
      }
    }
  }

  const clientId = clientIdText ? Number(clientIdText) : undefined;

  if (
    clientIdText &&
    (!/^[1-9]\d*$/.test(clientIdText) ||
      !Number.isInteger(clientId) ||
      Number(clientId) > 2147483647)
  ) {
    filterError = filterError ?? "Выберите корректного клиента.";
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

  const pageSize = 10;
  const pageText = typeof params.page === "string" ? params.page : "";
  const parsedPage = /^[1-9]\d*$/.test(pageText) ? Number(pageText) : 1;
  const requestedPage = Number.isSafeInteger(parsedPage) ? parsedPage : 1;

  const where: Prisma.DealWhereInput = {
    date: dateFilter,
    number: {
      contains: number,
      mode: "insensitive",
    },
    clientId,
  };

  const totalDeals = filterError ? 0 : await prisma.deal.count({ where });
  const totalPages = Math.max(1, Math.ceil(totalDeals / pageSize));
  const currentPage = Math.min(requestedPage, totalPages);

  const orderBy: Prisma.DealOrderByWithRelationInput[] = [{ [sort]: direction }];

  if (sort !== "id") {
    orderBy.push({ id: "desc" });
  }

  const deals = filterError
    ? []
    : await prisma.deal.findMany({
        where,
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
        orderBy,
        skip: (currentPage - 1) * pageSize,
        take: pageSize,
      });

  function getPageHref(
    page: number,
    sortField: "id" | "date" | "number" | "amount" = sort,
    sortDirection: "asc" | "desc" = direction,
  ) {
    const query = new URLSearchParams();

    if (columnsConfigured) {
      query.set("columnsConfigured", "1");

      for (const column of visibleColumns) {
        query.append("columns", column);
      }
    }

    if (date) {
      query.set("date", date);
    }

    if (number) {
      query.set("number", number);
    }

    if (clientIdText) {
      query.set("clientId", clientIdText);
    }

    query.set("page", String(page));
    query.set("sort", sortField);
    query.set("direction", sortDirection);

    return `/deals?${query.toString()}`;
  }

  function getSortHref(field: "id" | "date" | "number" | "amount") {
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

      <h1 className="mt-6 text-3xl font-semibold tracking-tight">Сделки</h1>

      <Link
        href="/deals/new"
        className="mt-4 inline-block rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
      >
        Добавить сделку
      </Link>

      <form
        key={JSON.stringify([date, number, clientIdText])}
        action="/deals"
        method="get"
        className="mt-6 flex flex-wrap items-end gap-4"
      >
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
          <label htmlFor="filter-date" className="mb-2 block text-sm font-medium">
            Дата
          </label>
          <input
            id="filter-date"
            name="date"
            type="date"
            min="0001-01-01"
            max="9999-12-31"
            defaultValue={date}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-600"
          />
        </div>

        <div>
          <label htmlFor="filter-number" className="mb-2 block text-sm font-medium">
            Номер
          </label>
          <input
            id="filter-number"
            name="number"
            type="search"
            defaultValue={number}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-600"
          />
        </div>

        <div>
          <label htmlFor="filter-client" className="mb-2 block text-sm font-medium">
            Клиент
          </label>
          <select
            id="filter-client"
            name="clientId"
            defaultValue={clientIdText}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-600"
          >
            <option value="">Все клиенты</option>

            {clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name} — {client.code}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          Найти
        </button>

        <Link
          href="/deals"
          className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-100"
        >
          Сбросить
        </Link>
      </form>

      <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        {!filterError && <p className="text-sm text-slate-600">Найдено сделок: {totalDeals}</p>}

        <ColumnVisibilityMenu
          action="/deals"
          columns={columnOptions}
          selectedColumns={visibleColumns}
          hiddenFields={{
            date,
            number,
            clientId: clientIdText,
            sort,
            direction,
            page: String(currentPage),
          }}
        />
      </div>

      {filterError ? (
        <p role="alert" className="mt-6 text-sm text-red-700">
          {filterError}
        </p>
      ) : visibleColumns.length === 0 ? (
        <p className="mt-6 text-slate-600">Все колонки скрыты. Выберите колонки для отображения.</p>
      ) : deals.length === 0 ? (
        <p className="mt-6 text-slate-600">
          {hasFilters ? "Сделки не найдены." : "Сделок пока нет."}
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Реестр сделок</caption>

            <thead className="bg-slate-100">
              <tr>
                {visibleColumns.includes("id") && (
                  <SortableTableHeader
                    label="ID"
                    href={getSortHref("id")}
                    direction={sort === "id" ? direction : undefined}
                  />
                )}

                {visibleColumns.includes("date") && (
                  <SortableTableHeader
                    label="Дата"
                    href={getSortHref("date")}
                    direction={sort === "date" ? direction : undefined}
                  />
                )}

                {visibleColumns.includes("number") && (
                  <SortableTableHeader
                    label="Номер"
                    href={getSortHref("number")}
                    direction={sort === "number" ? direction : undefined}
                  />
                )}

                {visibleColumns.includes("amount") && (
                  <SortableTableHeader
                    label="Сумма"
                    href={getSortHref("amount")}
                    direction={sort === "amount" ? direction : undefined}
                    align="right"
                  />
                )}

                {visibleColumns.includes("client") && (
                  <th scope="col" className="px-4 py-3 font-medium">
                    Клиент
                  </th>
                )}

                {visibleColumns.includes("description") && (
                  <th scope="col" className="px-4 py-3 font-medium">
                    Описание
                  </th>
                )}

                {visibleColumns.includes("actions") && (
                  <th scope="col" className="px-4 py-3 font-medium">
                    Действия
                  </th>
                )}
              </tr>
            </thead>

            <tbody>
              {deals.map((deal) => (
                <tr key={deal.id} className="border-t border-slate-200">
                  {visibleColumns.includes("id") && <td className="px-4 py-3">{deal.id}</td>}

                  {visibleColumns.includes("date") && (
                    <td className="whitespace-nowrap px-4 py-3">
                      {dateFormatter.format(deal.date)}
                    </td>
                  )}

                  {visibleColumns.includes("number") && (
                    <td className="whitespace-nowrap px-4 py-3">
                      <Link
                        href={`/deals/${deal.id}`}
                        className="font-medium underline underline-offset-4 hover:text-slate-600"
                      >
                        {deal.number}
                      </Link>
                    </td>
                  )}

                  {visibleColumns.includes("amount") && (
                    <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums">
                      {deal.amount.toFixed(2)}
                    </td>
                  )}

                  {visibleColumns.includes("client") && (
                    <td className="px-4 py-3">{deal.client.name}</td>
                  )}

                  {visibleColumns.includes("description") && (
                    <td className="px-4 py-3">{deal.description ?? "—"}</td>
                  )}

                  {visibleColumns.includes("actions") && (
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
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!filterError && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          previousHref={currentPage > 1 ? getPageHref(currentPage - 1) : undefined}
          nextHref={currentPage < totalPages ? getPageHref(currentPage + 1) : undefined}
          label="Страницы реестра сделок"
        />
      )}
    </main>
  );
}
