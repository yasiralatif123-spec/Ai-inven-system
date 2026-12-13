import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PURCHASE_FORM_MOCK_ENABLED } from "@/features/ai-assistant/constants";

export const metadata: Metadata = {
  title: "AI Purchase Form Mock (Local Dev)",
  robots: { index: false, follow: false },
};

export default async function AiPurchaseFormMockPage() {
  // Production route must return 404. The mock is also disabled by default in development.
  if (process.env.NODE_ENV === "production" || !PURCHASE_FORM_MOCK_ENABLED) {
    notFound();
  }

  const { PurchaseFormMockView } = await import("@/features/ai-assistant/dev/PurchaseFormMockView");
  return <PurchaseFormMockView />;
}
