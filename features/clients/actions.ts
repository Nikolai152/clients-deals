"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Prisma } from "@/generated/prisma/client";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export type ClientFormState = {
  error: string | null;
};

export async function createClient(
  _previousState: ClientFormState,
  formData: FormData,
): Promise<ClientFormState> {
  await requireUser();

  const nameValue = formData.get("name");
  const codeValue = formData.get("code");

  if (typeof nameValue !== "string" || typeof codeValue !== "string") {
    return { error: "Упс! Введены некорректные данные в форму." };
  }

  const name = nameValue.trim();
  const code = codeValue.trim();

  if (!name || !code) {
    return { error: "Заполните наименование и код клиента." };
  }

  try {
    await prisma.client.create({
      data: {
        name,
        code,
      },
    });
  } catch (error: unknown) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return { error: "Клиент с таким кодом уже существует." };
    }

    console.error("Failed to create client:", error);

    return { error: "Не удалось создать клиента. Попробуйте ещё раз." };
  }

  revalidatePath("/clients");
  redirect("/clients");
}

export async function updateClient(
  clientId: number,
  _previousState: ClientFormState,
  formData: FormData,
): Promise<ClientFormState> {
  await requireUser();

  if (
    !Number.isInteger(clientId) ||
    clientId <= 0 ||
    clientId > 2147483647
  ) {
    return { error: "Некорректный ID клиента." };
  }

  const nameValue = formData.get("name");
  const codeValue = formData.get("code");

  if (typeof nameValue !== "string" || typeof codeValue !== "string") {
    return { error: "Некорректные данные формы." };
  }

  const name = nameValue.trim();
  const code = codeValue.trim();

  if (!name || !code) {
    return { error: "Заполните наименование и код клиента." };
  }

  try {
    await prisma.client.update({
      where: {
        id: clientId,
      },
      data: {
        name,
        code,
      },
    });
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        return { error: "Клиент с таким кодом уже существует." };
      }

      if (error.code === "P2025") {
        return { error: "Клиент не найден." };
      }
    }

    console.error("Failed to update client:", error);

    return { error: "Не удалось обновить клиента. Попробуйте ещё раз." };
  }

  revalidatePath("/clients");
  revalidatePath(`/clients/${clientId}`);
  redirect("/clients");
}

export async function deleteClient(
  clientId: number,
): Promise<ClientFormState> {
  await requireUser();

  if (
    !Number.isInteger(clientId) ||
    clientId <= 0 ||
    clientId > 2147483647
  ) {
    return { error: "Некорректный ID клиента." };
  }

  try {
    await prisma.client.delete({
      where: {
        id: clientId,
      },
    });
  } catch (error: unknown) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return { error: "Клиент не найден." };
    }

    console.error("Failed to delete client:", error);

    return { error: "Не удалось удалить клиента. Попробуйте ещё раз." };
  }

  revalidatePath("/clients");
  revalidatePath(`/clients/${clientId}`);
  redirect("/clients");
}
