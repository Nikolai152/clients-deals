import AppNavigation from "@/components/app-navigation";
import { requireUser } from "@/lib/auth";

export default async function Home() {
  await requireUser();

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <AppNavigation />

      <h1 className="mt-6 text-3xl font-semibold tracking-tight">Клиенты и сделки</h1>

      <p className="mt-3 text-base text-slate-600">
        Приложение для ведения справочника клиентов и реестра сделок.
      </p>
    </main>
  );
}
