"use client";

import DeleteConfirmationButton from "@/components/delete-confirmation-button";
import { deleteClient } from "./actions";

type DeleteClientButtonProps = {
  client: {
    id: number;
    name: string;
  };
};

export default function DeleteClientButton({ client }: DeleteClientButtonProps) {
  const deleteClientWithId = deleteClient.bind(null, client.id);

  return (
    <DeleteConfirmationButton
      title="Удалить клиента?"
      itemLabel={client.name}
      description="Клиент и все его сделки будут удалены без возможности восстановления."
      action={deleteClientWithId}
    />
  );
}
