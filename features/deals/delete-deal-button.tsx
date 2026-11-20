"use client";

import DeleteConfirmationButton from "@/components/delete-confirmation-button";
import { deleteDeal } from "./actions";

type DeleteDealButtonProps = {
  deal: {
    id: number;
    number: string;
  };
};

export default function DeleteDealButton({ deal }: DeleteDealButtonProps) {
  const deleteDealWithId = deleteDeal.bind(null, deal.id);

  return (
    <DeleteConfirmationButton
      title="Удалить сделку?"
      itemLabel={deal.number}
      description="Сделка будет удалена без возможности восстановления."
      action={deleteDealWithId}
    />
  );
}
