import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AppNavigation from "@/components/app-navigation";

export default async function ClientPage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();

  const { id } = await params;

  if (!/^[1-9]\d*$/.test(id)) {
    notFound();
  }

  const clientId = Number(id);

  if (!Number.isSafeInteger(clientId) || clientId > 2147483647) {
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

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <AppNavigation />

      <Link
        href="/clients"
        className="mt-6 inline-block text-sm text-slate-600 underline underline-offset-4 hover:text-slate-900"
      >
        К списку клиентов
      </Link>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight">{client.name}</h1>

      <dl className="mt-6 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-4 rounded-lg border border-slate-200 bg-white p-6">
        <dt className="font-medium">ID</dt>
        <dd>{client.id}</dd>

        <dt className="font-medium">Наименование</dt>
        <dd className="break-words">{client.name}</dd>

        <dt className="font-medium">Код</dt>
        <dd className="break-words">{client.code}</dd>
      </dl>
    </main>
  );
}
