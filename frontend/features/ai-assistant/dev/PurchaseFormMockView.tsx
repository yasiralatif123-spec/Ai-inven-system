"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import type { AiAssistantPurchaseFormUi, PurchaseFormSubmissionValues } from "../types";
import { PurchaseFormCardView } from "../components/PurchaseFormCardView";
import { mockProducts, mockPurchaseScenarios, mockSuppliers } from "./purchase-form-fixtures";

type PreviewState = {
  supplierName: string;
  values: PurchaseFormSubmissionValues;
} | null;

export function PurchaseFormMockView() {
  const { user, loading } = useAuth();
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [showValidation, setShowValidation] = useState(false);
  const [preview, setPreview] = useState<PreviewState>(null);
  const [submitLog, setSubmitLog] = useState<string[]>([]);

  const scenario = mockPurchaseScenarios[scenarioIndex] ?? mockPurchaseScenarios[0];
  const ui: AiAssistantPurchaseFormUi = useMemo(() => ({ ...scenario.ui }), [scenario]);

  if (loading) {
    return <div className="p-6 text-sm text-secondary">Checking session...</div>;
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl p-6">
        <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-5">
          <h1 className="text-lg font-semibold text-on-surface">Sign in required</h1>
          <p className="mt-2 text-sm text-secondary">
            Sign in to use the local AI purchase form mock. This mock does not bypass authentication.
          </p>
          <Link href="/login" className="mt-4 inline-flex rounded-md bg-primary px-3 py-2 text-sm text-on-primary">
            Go to sign in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4 p-4 sm:p-6">
      <div className="rounded-lg border border-amber-300 bg-amber-50 p-4">
        <p className="text-sm font-semibold text-amber-900">LOCAL MOCK MODE — no backend, no n8n, no Purchase records.</p>
        <p className="mt-1 text-xs text-amber-900">
          This page uses fake fixture suppliers/products only. Fake IDs are local fixture identifiers and are never used for
          database lookups or API requests. The approval action is disabled.
        </p>
      </div>

      <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-4">
        <div className="flex flex-wrap items-end gap-3">
          <label className="block min-w-[260px] flex-1">
            <span className="mb-1 block text-xs font-medium text-secondary">Scenario</span>
            <select
              value={scenarioIndex}
              onChange={(e) => {
                setScenarioIndex(Number(e.target.value));
                setPreview(null);
                setSubmitLog([]);
              }}
              className="h-9 w-full rounded-md border border-input-border bg-input px-2 text-sm"
            >
              {mockPurchaseScenarios.map((item, index) => (
                <option key={item.ui.formId} value={index}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 pb-2 text-xs text-on-surface">
            <input
              type="checkbox"
              checked={showValidation}
              onChange={(e) => setShowValidation(e.target.checked)}
            />
            Show validation
          </label>

          <button
            type="button"
            onClick={() => {
              setPreview(null);
              setSubmitLog([]);
              setScenarioIndex((i) => i);
            }}
            className="h-9 rounded-md border border-outline-variant px-3 text-xs text-on-surface hover:bg-surface-container"
          >
            Clear preview/log
          </button>
        </div>

        <p className="mt-3 text-xs text-secondary">
          Signed in as: <span className="font-medium text-on-surface">{user.email || user.name || user.id}</span>. No
          supplier/product/purchase/AI chat API calls are made by this mock form.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <PurchaseFormCardView
            key={scenario.ui.formId}
            ui={ui}
            lookups={{
              suppliers: mockSuppliers,
              products: mockProducts,
              loading: false,
              error: null,
            }}
            disabled={false}
            submitting={false}
            showValidation={showValidation}
            onPreviewSubmission={(values, supplierName) => {
              setPreview({ values, supplierName });
            }}
            onSubmit={async (_formId, values, supplierName) => {
              // Local-only mock log. No API call, no purchase creation.
              setSubmitLog((prev) => [
                `${new Date().toLocaleTimeString()} — blocked local mock submit captured for ${supplierName} (${values.items.length} items, total preview).`,
                ...prev,
              ]);
              setPreview({ values, supplierName });
            }}
          />
        </div>

        <div className="space-y-4">
          <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-4">
            <h2 className="text-sm font-semibold text-on-surface">Preview submission JSON</h2>
            <p className="mt-1 text-[11px] text-secondary">
              Generated locally by the pure payload builder. Nothing is sent.
            </p>
            <pre className="mt-3 max-h-[420px] overflow-auto rounded-md bg-surface-container p-3 text-[10px] leading-relaxed text-on-surface">
              {preview ? JSON.stringify(preview, null, 2) : "No preview yet. Click “Preview submission JSON (local only)”."}
            </pre>
          </div>

          <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-4">
            <h2 className="text-sm font-semibold text-on-surface">Local submit log</h2>
            <p className="mt-1 text-[11px] text-secondary">
              Should remain empty during normal testing. The approval button is disabled by the global gate.
            </p>
            {submitLog.length === 0 ? (
              <p className="mt-3 text-[11px] text-secondary">No submit events.</p>
            ) : (
              <ul className="mt-3 space-y-2 text-[11px] text-on-surface">
                {submitLog.map((entry, i) => (
                  <li key={`${i}-${entry}`}>{entry}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
