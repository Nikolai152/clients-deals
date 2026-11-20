import SignOutButton from "@/components/sign-out-button";
import { requireUser } from "@/lib/auth";
import Link from "next/link";

export default async function Home() {
  await requireUser();

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">Клиенты и сделки</h1>
        <SignOutButton />
      </div>
      <p className="mt-3 text-base text-slate-600">
        Приложение для ведения справочника клиентов и реестра сделок.
      </p>
      <Link
        href="/clients"
        className="mt-6 inline-block text-sm font-medium text-slate-700 underline underline-offset-4 hover:text-slate-900"
      >
        Клиенты
      </Link>
      <Link
        href="/deals"
        className="mt-6 ml-6 inline-block text-sm font-medium text-slate-700 underline underline-offset-4 hover:text-slate-900"
      >
        Сделки
      </Link>
    </main>
  );
}
