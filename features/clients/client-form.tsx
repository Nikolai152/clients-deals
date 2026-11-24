"use client";

import Link from "next/link";
import { startTransition, useActionState, type SubmitEvent } from "react";
import { createClient, type ClientFormState } from "./actions";

const initialState: ClientFormState = {
  error: null,
};

type ClientFormProps = {
  client?: {
    id: number;
    name: string;
    code: string;
  };
  action?: (state: ClientFormState, formData: FormData) => Promise<ClientFormState>;
};

export default function ClientForm({ client, action = createClient }: ClientFormProps) {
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
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium">
          Наименование
        </label>
        <input
          id="name"
          name="name"
          type="text"
          defaultValue={client?.name ?? ""}
          required
          readOnly={isPending}
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-600"
        />
      </div>

      <div>
        <label htmlFor="code" className="mb-2 block text-sm font-medium">
          Код
        </label>
        <input
          id="code"
          name="code"
          type="text"
          defaultValue={client?.code ?? ""}
          required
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
          {isPending ? "Сохраняем…" : client ? "Сохранить изменения" : "Создать клиента"}
        </button>

        <Link
          href="/clients"
          className="text-sm text-slate-600 underline underline-offset-4 hover:text-slate-900"
        >
          Отмена
        </Link>
      </div>
    </form>
  );
}
