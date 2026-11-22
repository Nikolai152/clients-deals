import { notFound } from "next/navigation";
import { updateClient } from "@/features/clients/actions";
import ClientForm from "@/features/clients/client-form";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AppNavigation from "@/components/app-navigation";

export default async function EditClientPage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();

  const { id } = await params;

  if (!/^[1-9]\d*$/.test(id)) {
    notFound();
  }

  const clientId = Number(id);

  if (!Number.isInteger(clientId) || clientId > 2147483647) {
    notFound();
  }

  const client = await prisma.client.findUnique({
    where: {
      id: clientId,
    },
    select: {
      id: true,
      name: true,
      code: true,
    },
  });

  if (!client) {
    notFound();
  }

  const updateClientWithId = updateClient.bind(null, client.id);

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <AppNavigation />

      <h1 className="mt-6 text-3xl font-semibold tracking-tight">Редактирование клиента</h1>

      <ClientForm client={client} action={updateClientWithId} />
    </main>
  );
}
