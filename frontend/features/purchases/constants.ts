import type { CreatePurchaseStatus, PurchaseStatus, SelectablePurchaseStatus } from "./types";

export const UNIT_OPTIONS = ["Carton", "Box", "Piece"];

export const PAYMENT_METHODS = ["Cash", "Bank Transfer", "Cheque", "Online Transfer"];

// Option B: Received is selectable at create only (existing warning preserved).
export const PURCHASE_CREATE_STATUSES: SelectablePurchaseStatus[] = [
  "Draft",
  "Ordered",
  "Received",
];

export function selectableStatusesFor(
  mode: "create" | "edit",
  currentStatus: CreatePurchaseStatus
): SelectablePurchaseStatus[] {
  if (mode === "create") {
    return PURCHASE_CREATE_STATUSES;
  }

  // Edit: only Draft/Ordered can change status (Draft <-> Ordered).
  // Partially Received and Received are receiving-derived/read-only in edit.
  // Cancelled is terminal.
  if (currentStatus === "Draft" || currentStatus === "Ordered") {
    return ["Draft", "Ordered"];
  }

  return [];
}

export function canSavePurchaseStatus(status: CreatePurchaseStatus): boolean {
  // Cancelled is terminal. All other existing purchases may be saved for approved
  // non-stock/status-locked edits (backend remains authoritative).
  return status !== "Cancelled";
}

export function canEditPurchase(status: PurchaseStatus): boolean {
  // D4: hide Edit for Received; Cancelled also not editable.
  return status !== "Received" && status !== "Cancelled";
}

export type ReceiveControl = {
  visible: boolean;
  enabled: boolean;
  reason?: string;
};

export function getReceiveControl(status: PurchaseStatus): ReceiveControl {
  switch (status) {
    case "Draft":
      // D1: hidden until Ordered.
      return { visible: false, enabled: false };
    case "Ordered":
    case "Partially Received":
      return { visible: true, enabled: true };
    case "Received":
      return {
        visible: true,
        enabled: false,
        reason: "All ordered stock has been received.",
      };
    case "Cancelled":
      return {
        visible: true,
        enabled: false,
        reason: "Cancelled purchases cannot receive stock.",
      };
    default:
      return { visible: false, enabled: false };
  }
}
