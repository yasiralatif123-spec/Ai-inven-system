# AI Purchase Form – Local Mock Mode (Dev Only)

This folder contains a **local-only** mock harness for the AI Purchase form. It is for frontend testing without backend/n8n support.

## Safety

- No backend, API, database, n8n, or `.env` changes.
- No real Purchase records are created.
- The mock does **not** call `submitPurchaseForm`, `/api/ai-assistant/chat`, or `/api/purchases`.
- Fake MongoDB-style IDs in fixtures are **local fixture identifiers only**. They are never used for database lookups or API requests.
- `PURCHASE_FORM_SUBMISSION_ENABLED` remains `false`.
- `PURCHASE_FORM_MOCK_ENABLED` is `false` by default.
- The dev route returns `404` in production (`process.env.NODE_ENV === "production"`).

## Enable locally

1. In `frontend/features/ai-assistant/constants.ts`, set:

   ```ts
   export const PURCHASE_FORM_MOCK_ENABLED = true;
   ```

2. Start the frontend:

   ```powershell
   cd frontend
   npm run dev
   ```

3. Sign in with a normal local account.
4. Open:

   ```text
   http://localhost:3000/dev/ai-purchase-form
   ```

## What to test

- Supplier selection and supplier-linked catalog filtering.
- Search shows 8 products initially; typing 1 char shows min-2-char helper; 2+ chars filters by name/SKU after 300ms debounce.
- Max 20 line items; duplicate products blocked.
- Catalog price prefill, owner price edit, `priceBasis` preview, reset-to-catalog, unit-change repricing.
- Totals/payment/validation.
- “Preview submission JSON (local only)” shows the payload preview without sending anything.
- Approval button remains disabled (global gate is false).
- Browser Network tab shows no purchase/chat/product/supplier submission calls from this mock.

## Disable after testing

Set:

```ts
export const PURCHASE_FORM_MOCK_ENABLED = false;
```

Or delete:

- `frontend/app/dev/ai-purchase-form/`
- `frontend/features/ai-assistant/dev/`

## Test commands (from `frontend/package.json`)

```powershell
cd frontend
npm test                        # vitest run
npx tsc --noEmit --pretty false
npm run lint
```
