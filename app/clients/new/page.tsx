import ClientForm from "@/features/clients/client-form";
import { requireUser } from "@/lib/auth";
import AppNavigation from "@/components/app-navigation";

export default async function NewClientPage() {
  await requireUser();

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <AppNavigation />

      <h1 className="mt-6 text-3xl font-semibold tracking-tight">Новый клиент</h1>

      <ClientForm />
    </main>
  );
}
