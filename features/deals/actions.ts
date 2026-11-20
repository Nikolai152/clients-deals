"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Prisma } from "@/generated/prisma/client";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export type DealFormState = {
  error: string | null;
};

function parseDealFormData(formData: FormData) {
  const dateValue = formData.get("date");
  const numberValue = formData.get("number");
  const amountValue = formData.get("amount");
  const clientIdValue = formData.get("clientId");
  const descriptionValue = formData.get("description");

  if (
    typeof dateValue !== "string" ||
    typeof numberValue !== "string" ||
    typeof amountValue !== "string" ||
    typeof clientIdValue !== "string" ||
    (descriptionValue !== null && typeof descriptionValue !== "string")
  ) {
    return { data: null, error: "Некорректные данные формы." };
  }

  const date = dateValue.trim();
  const number = numberValue.trim();
  const amount = amountValue.trim().replace(",", ".");
  const clientIdText = clientIdValue.trim();
  const description = descriptionValue?.trim() || null;

  if (!date || !number || !amount || !clientIdText) {
    return { data: null, error: "Заполните дату, номер, сумму и клиента." };
  }

  if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(date) || date.startsWith("0000")) {
    return { data: null, error: "Укажите корректную дату." };
  }

  const dealDate = new Date(`${date}T00:00:00.000Z`);

  if (Number.isNaN(dealDate.getTime()) || dealDate.toISOString().slice(0, 10) !== date) {
    return { data: null, error: "Укажите существующую дату." };
  }

  if (!/^\d{1,10}(\.\d{1,2})?$/.test(amount)) {
    return {
      data: null,
      error: "Сумма должна содержать до 10 цифр до разделителя и до 2 после.",
    };
  }

  const dealAmount = new Prisma.Decimal(amount);

  if (dealAmount.lte(0)) {
    return { data: null, error: "Сумма должна быть больше нуля." };
  }

  if (!/^[1-9]\d*$/.test(clientIdText)) {
    return { data: null, error: "Выберите клиента." };
  }

  const clientId = Number(clientIdText);

  if (!Number.isInteger(clientId) || clientId > 2147483647) {
    return { data: null, error: "Некорректный ID клиента." };
  }

  return {
    data: {
      date: dealDate,
      number,
      amount: dealAmount,
      clientId,
      description,
    },
    error: null,
  };
}

export async function createDeal(
  _previousState: DealFormState,
  formData: FormData,
): Promise<DealFormState> {
  await requireUser();

  const result = parseDealFormData(formData);

  if (!result.data) {
    return { error: result.error };
  }

  try {
    await prisma.deal.create({
      data: result.data,
    });
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        return { error: "Сделка с таким номером уже существует." };
      }

      if (error.code === "P2003") {
        return { error: "Клиент не найден. Обновите страницу и выберите клиента." };
      }
    }

    console.error("Failed to create deal:", error);

    return { error: "Не удалось создать сделку. Попробуйте ещё раз." };
  }

  revalidatePath("/deals");
  redirect("/deals");
}

export async function updateDeal(
  dealId: number,
  _previousState: DealFormState,
  formData: FormData,
): Promise<DealFormState> {
  await requireUser();

  if (!Number.isInteger(dealId) || dealId <= 0 || dealId > 2147483647) {
    return { error: "Некорректный ID сделки." };
  }

  const result = parseDealFormData(formData);

  if (!result.data) {
    return { error: result.error };
  }

  try {
    await prisma.deal.update({
      where: {
        id: dealId,
      },
      data: result.data,
    });
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        return { error: "Сделка с таким номером уже существует." };
      }

      if (error.code === "P2003") {
        return { error: "Клиент не найден. Обновите страницу и выберите клиента." };
      }

      if (error.code === "P2025") {
        return { error: "Сделка не найдена. Возможно, она была удалена." };
      }
    }

    console.error("Failed to update deal:", error);

    return { error: "Не удалось обновить сделку. Попробуйте ещё раз." };
  }

  revalidatePath("/deals");
  revalidatePath(`/deals/${dealId}`);
  redirect("/deals");
}

export async function deleteDeal(dealId: number): Promise<DealFormState> {
  await requireUser();

  if (!Number.isInteger(dealId) || dealId <= 0 || dealId > 2147483647) {
    return { error: "Некорректный ID сделки." };
  }

  try {
    await prisma.deal.delete({
      where: {
        id: dealId,
      },
    });
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return { error: "Сделка не найдена." };
    }

    console.error("Failed to delete deal:", error);

    return { error: "Не удалось удалить сделку. Попробуйте ещё раз." };
  }

  revalidatePath("/deals");
  revalidatePath(`/deals/${dealId}`);
  redirect("/deals");
}
