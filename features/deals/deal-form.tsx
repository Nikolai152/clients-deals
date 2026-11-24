"use client";

import Link from "next/link";
import { startTransition, useActionState, type SubmitEvent } from "react";
import { createDeal, type DealFormState } from "./actions";
import DatePicker from "@/components/date-picker";

type DealFormProps = {
  clients: {
    id: number;
    name: string;
    code: string;
  }[];
  deal?: {
    date: string;
    number: string;
    amount: string;
    clientId: number;
    description: string | null;
  };
  action?: (state: DealFormState, formData: FormData) => Promise<DealFormState>;
};

const initialState: DealFormState = {
  error: null,
};

export default function DealForm({ clients, deal, action = createDeal }: DealFormProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isPending) {
      return;
    }

    const formData = new FormData(event.currentTarget);

    startTransition(() => formAction(formData));
  }

  return (
    <form action={formAction} onSubmit={handleSubmit} className="mt-6 max-w-md space-y-5">
      <DatePicker
        id="date"
        name="date"
        label="Дата"
        defaultValue={deal?.date ?? ""}
        disabled={isPending}
      />

      <div>
        <label htmlFor="number" className="mb-2 block text-sm font-medium">
          Номер
        </label>
        <input
          id="number"
          name="number"
          type="text"
          defaultValue={deal?.number ?? ""}
          required
          readOnly={isPending}
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-600"
        />
      </div>

      <div>
        <label htmlFor="amount" className="mb-2 block text-sm font-medium">
          Сумма
        </label>
        <input
          id="amount"
          name="amount"
          type="number"
          defaultValue={deal?.amount ?? ""}
          min="0.01"
          max="9999999999.99"
          step="0.01"
          required
          readOnly={isPending}
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-600"
        />
      </div>

      <div>
        <label htmlFor="clientId" className="mb-2 block text-sm font-medium">
          Клиент
        </label>
        <select
          id="clientId"
          name="clientId"
          defaultValue={deal?.clientId ?? ""}
          required
          disabled={isPending}
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-600 disabled:bg-slate-100"
        >
          <option value="" disabled>
            Выберите клиента
          </option>
          {clients.map((client) => (
            <option key={client.id} value={client.id}>
              {client.name} — {client.code}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="description" className="mb-2 block text-sm font-medium">
          Описание
        </label>
        <textarea
          id="description"
          name="description"
          defaultValue={deal?.description ?? ""}
          rows={4}
          readOnly={isPending}
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-600"
        />
      </div>

      {state.error && (
        <p role="alert" className="text-sm text-red-700">
          {state.error}
        </p>
      )}

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:cursor-wait disabled:opacity-60"
        >
          {isPending ? "Сохраняем…" : deal ? "Сохранить изменения" : "Создать сделку"}
        </button>

        <Link
          href="/deals"
          className="text-sm text-slate-600 underline underline-offset-4 hover:text-slate-900"
        >
          Отмена
        </Link>
      </div>
    </form>
  );
}
