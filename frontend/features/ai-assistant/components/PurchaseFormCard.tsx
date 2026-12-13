"use client";

import { usePurchaseLookups } from "@/features/purchases/hooks/usePurchaseLookups";
import type { AiAssistantPurchaseFormUi, PurchaseFormSubmissionValues } from "../types";
import { PurchaseFormCardView } from "./PurchaseFormCardView";

type Props = {
  ui: AiAssistantPurchaseFormUi;
  disabled?: boolean;
  submitting?: boolean;
  onSubmit: (formId: string, values: PurchaseFormSubmissionValues, supplierName: string) => Promise<void> | void;
};

export function PurchaseFormCard({ ui, disabled, submitting, onSubmit }: Props) {
  const lookups = usePurchaseLookups();

  return (
    <PurchaseFormCardView
      ui={ui}
      lookups={{
        suppliers: lookups.suppliers,
        products: lookups.products,
        loading: lookups.suppliersLoading || lookups.productsLoading,
        error: lookups.error,
      }}
      disabled={disabled}
      submitting={submitting}
      onSubmit={onSubmit}
    />
  );
}
