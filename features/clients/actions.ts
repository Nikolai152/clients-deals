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
