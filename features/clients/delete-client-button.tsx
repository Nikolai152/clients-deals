"use client";

import { useActionState, useRef } from "react";
import { deleteClient, type ClientFormState } from "./actions";

type DeleteClientButtonProps = {
  client: {
    id: number;
    name: string;
  };
};

const initialState: ClientFormState = {
  error: null,
};

export default function DeleteClientButton({
  client,
}: DeleteClientButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const deleteClientWithId = deleteClient.bind(null, client.id);

  const [state, formAction, isPending] = useActionState(
    deleteClientWithId,
    initialState,
  );

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="rounded-md border border-red-300 bg-white px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50"
      >
        Удалить
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Удаление клиента"
        onCancel={(event) => {
          if (isPending) {
            event.preventDefault();
          }
        }}
        className="m-auto w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 text-slate-900 backdrop:bg-black/40"
      >
        <h2 className="text-xl font-semibold">Удалить клиента?</h2>

        <p className="mt-4 break-words font-medium">{client.name}</p>

        <p className="mt-2 text-sm text-slate-600">
          Клиент и все его сделки будут удалены без возможности
          восстановления.
        </p>

        <form action={formAction} className="mt-6 space-y-4">
          {state.error && (
            <p role="alert" className="text-sm text-red-700">
              {state.error}
            </p>
          )}

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              disabled={isPending}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-100 disabled:opacity-60"
            >
              Отмена
            </button>

            <button
              type="submit"
              disabled={isPending}
              className="rounded-md bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800 disabled:cursor-wait disabled:opacity-60"
            >
              {isPending ? "Удаляем…" : "Удалить"}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
