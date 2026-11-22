import Link from "next/link";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  previousHref?: string;
  nextHref?: string;
  label: string;
};

export default function Pagination({
  currentPage,
  totalPages,
  previousHref,
  nextHref,
  label,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const linkClassName =
    "rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-100";

  const disabledClassName = "rounded-md border border-slate-200 px-4 py-2 text-sm text-slate-400";

  return (
    <nav aria-label={label} className="mt-6 flex flex-wrap items-center justify-between gap-4">
      <p className="text-sm text-slate-600">
        Страница {currentPage} из {totalPages}
      </p>

      <div className="flex gap-3">
        {previousHref ? (
          <Link href={previousHref} className={linkClassName}>
            Назад
          </Link>
        ) : (
          <span aria-disabled="true" className={disabledClassName}>
            Назад
          </span>
        )}

        {nextHref ? (
          <Link href={nextHref} className={linkClassName}>
            Вперёд
          </Link>
        ) : (
          <span aria-disabled="true" className={disabledClassName}>
            Вперёд
          </span>
        )}
      </div>
    </nav>
  );
}
