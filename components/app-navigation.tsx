import Link from "next/link";
import SignOutButton from "@/components/sign-out-button";

export default function AppNavigation() {
  return (
    <nav
      aria-label="Основная навигация"
      className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6"
    >
      <div className="flex items-center gap-4">
        <Link
          href="/"
          className="text-sm font-medium text-slate-600 hover:text-slate-900 hover:underline"
        >
          На главную
        </Link>

        <details className="relative">
          <summary className="cursor-pointer rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-100">
            Разделы
          </summary>

          <div className="absolute left-0 z-20 mt-2 min-w-44 rounded-lg border border-slate-200 bg-white p-1 shadow-md">
            <Link href="/clients" className="block rounded-md px-3 py-2 text-sm hover:bg-slate-100">
              Клиенты
            </Link>

            <Link href="/deals" className="block rounded-md px-3 py-2 text-sm hover:bg-slate-100">
              Сделки
            </Link>
          </div>
        </details>
      </div>

      <SignOutButton />
    </nav>
  );
}
