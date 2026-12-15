"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import type { AiAssistantPurchaseFormUi, PurchaseFormSubmissionValues } from "../types";
import { usePurchaseLookups } from "@/features/purchases/hooks/usePurchaseLookups";
import { PurchaseFormCardView } from "./PurchaseFormCardView";

type Props = {
  ui: AiAssistantPurchaseFormUi;
  disabled?: boolean;
  submitting?: boolean;
  onSubmit: (formId: string, values: PurchaseFormSubmissionValues, supplierName: string) => Promise<void> | void;
};

export function PurchaseFormCard({ ui, disabled, submitting, onSubmit }: Props) {
  const lookups = usePurchaseLookups();
  const searchParams = useSearchParams();

  // URL prefill support (frontend-only): only used as fallback when AI did not provide initial values.
  const mergedUi = useMemo(() => {
    const supplierIdParam = searchParams.get("supplierId") || "";
    const productIdParam = searchParams.get("product") || searchParams.get("productId") || "";
    const quantityParam = searchParams.get("quantity") || "";
    const hasUrlPrefill = Boolean(supplierIdParam || productIdParam || quantityParam);
    if (!hasUrlPrefill) return ui;

    const initial = ui.initialValues || {};
    const items = initial.items && initial.items.length > 0
      ? initial.items
      : productIdParam
        ? [{ productId: productIdParam, quantity: quantityParam || undefined }]
        : initial.items;

    return {
      ...ui,
      initialValues: {
        ...initial,
        supplierId: initial.supplierId || supplierIdParam || undefined,
        items,
      },
    };
  }, [ui, searchParams]);

  return (
    <PurchaseFormCardView
      ui={mergedUi}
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
