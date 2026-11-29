# Dynamic Alerts API contract

Base path: `/api/alerts`

This API powers the Dynamic Alerts UI (`/notifications`, the shared
`AlertsProvider`, and the sidebar/header badge). It is a **read-only,
backend-authoritative alert engine**. Alerts are recomputed from current
business data on every request. Nothing is persisted: there is no notification
collection, no inbox, no read/unread state, no per-user notification state, no
notification history, and no email/WhatsApp/push side effect.

## Authorization and tenancy

The router uses the same `enforceTenantAuth` gate as the other business APIs:

- `AUTH_ENFORCEMENT=false`: legacy public behavior remains.
- `AUTH_ENFORCEMENT=true`: a valid session cookie is required (`401` otherwise).
- Both `AUTH_ENFORCEMENT=true` and `TENANT_ENFORCEMENT=true`: every source query
  is scoped to `req.auth.businessId`. Cross-tenant records never appear.

`GET /api/alerts` is the only endpoint. No source document is written.

## Query parameters

| Name | Allowed values | Default |
|---|---|---|
| `category` | `inventory`, `customer`, `supplier`, `sales`, `purchase` | all |
| `severity` | `critical`, `warning`, `info` | all |
| `type` | Any catalog type listed below | all |
| `entityType` | `product`, `customer`, `supplier`, `sale-order`, `purchase` | all |
| `entityId` | Non-empty string | all |
| `limit` | Integer `1`–`200` | `100` |

Invalid values return `400` with the existing validation shape:

```json
{
  "message": "Invalid request",
  "errors": [{ "path": "severity", "message": "..." }]
}
```

## Response

```json
{
  "alerts": [
    {
      "id": "inventory:low-stock:product:691f...",
      "businessId": "690a...",
      "category": "inventory",
      "type": "low-stock",
      "severity": "warning",
      "title": "Low stock",
      "message": "Product A is within its reorder threshold.",
      "entityType": "product",
      "entityId": "691f...",
      "entityName": "Product A",
      "metadata": {
        "currentStock": 6,
        "reorderThreshold": 10,
        "unit": "Piece",
        "sourceUpdatedAt": "2026-11-29T10:00:00.000Z"
      },
      "generatedAt": "2026-11-29T10:05:00.000Z"
    }
  ],
  "total": 17,
  "hasMore": false,
  "generatedAt": "2026-11-29T10:05:00.000Z"
}
```

`severity` is lowercase in the API. The display labels are `Critical`,
`Warning`, and `Info`. Results are sorted by severity rank (critical first),
then by `metadata.sourceUpdatedAt` descending, then by `id` ascending. `total`
counts all matching alerts before `limit` is applied.

## Stable IDs

Alert IDs are deterministic:

```text
<category>:<type>:<entityType>:<entityId>
```

Examples:

- `inventory:out-of-stock:product:<productId>`
- `customer:credit-limit-exceeded:customer:<customerId>`
- `sales:credit-hold:sale-order:<orderNumber>`
- `purchase:delayed-order:purchase:<purchaseNumber>`

There are no random UUIDs. A response never contains the same
`(businessId, id)` pair twice.

## Entity labels and display fields

`entityName` is the saved entity label: `product.title`,
`customer.name || customer.businessName`, `supplier.name`, `orderNumber`, or
`purchaseNumber`. It is `null` when no saved label exists. A raw MongoDB `_id`
is never substituted as a name. Saved labels such as `A` and `12` are returned
verbatim; the client must not rename, filter, or normalize them.

The Dynamic Alerts UI formats only values returned by this API:

- Currency fields (`openingBalance`, `openingBalancePaid`,
  `remainingOpeningBalance`, `outstanding`, `creditLimit`, `availableCredit`,
  `exceededAmount`, `purchasePayable`, `totalPayable`) display with `Rs.` and at
  most 2 decimal places.
- Percentage fields (`utilizationPercentage` and the compatibility alias
  `creditExposurePercent`) display with at most 1 decimal place.
- `generatedAt` is the response-level check time. `metadata.sourceUpdatedAt`
  is the source record's update time. They are labeled separately in the UI.

## Catalog and formulas

`Product.openingStock` is the authoritative current stock. `StockMovement` is
an audit ledger only and is never summed.

### Inventory

| Type | Severity | Condition |
|---|---|---|
| `out-of-stock` | critical | `stock === 0` |
| `critical-stock` | critical | `stock > 0 && stock < 0.5 * reorderThreshold` |
| `low-stock` | warning | `stock >= 0.5 * reorderThreshold && stock <= reorderThreshold` |
| `expiring-soon` | warning | expiry date is today or within the next 30 days |
| `expired` | critical | expiry date is before today |

A product receives at most one stock alert (Out of Stock → Critical → Low).
Expiry is an independent product-level dimension: Expired wins over Expiring
Soon. Missing expiry dates produce no alert, and no batch/lot data is invented.

### Customers

| Type | Severity | Condition |
|---|---|---|
| `near-credit-limit` | warning | exposure is at least 80% but not over the limit |
| `credit-limit-exceeded` | critical | authoritative outstanding `> creditLimit` |
| `outstanding-balance` | info | authoritative `outstanding > 0` |
| `remaining-opening-balance` | info | `remainingOpeningBalance > 0` |

`creditLimit = 0` means No Limit Set. An exact-limit balance is Near, not
Exceeded. Credit alerts are informational and never block sales. Credit
metadata includes `availableCredit = max(limit - outstanding, 0)`,
`exceededAmount = max(outstanding - limit, 0)`, and
`utilizationPercentage` (with `creditExposurePercent` retained as an alias).
Money is rounded to 2 decimals and utilization to 1 decimal by the backend.
Overdue payment alerts are intentionally excluded because no reliable payment
due date exists.

### Suppliers

| Type | Severity | Condition |
|---|---|---|
| `outstanding-payable` | warning | ledger-derived `outstanding > 0` |
| `remaining-opening-balance` | info | `remainingOpeningBalance > 0` |

Supplier values are derived from opening-balance payment records plus active
purchase payables: `totalPayable = remainingOpeningBalance + purchasePayable`.
`totalPayable` is exposed as an alias of the derived `outstanding`. Stored
denormalized `outstanding` is never trusted. Overdue payable alerts are
intentionally excluded.

### Sales

| Type | Severity | Condition |
|---|---|---|
| `pending-approval` | info | stored status is `Pending Approval` |
| `processing` | info | stored status is `Processing` |
| `credit-hold` | warning | stored status is `Credit Hold` |

`Credit Hold` is a stored order status; it is not derived from a customer's
credit status. Cancelled and Delivered orders are excluded.

### Purchases

| Type | Severity | Condition |
|---|---|---|
| `pending-receiving` | info | `Ordered` and no received quantity |
| `partially-received` | warning | some, but not all, base quantity received |
| `delayed-order` | warning | receiving incomplete and `expectedDelivery` is before today |

Authoritative received base quantities are used, not status alone. Fully
received and cancelled purchases are excluded. `expectedDelivery` is used only
for receiving delay, never as a payment due date. Partial receipt and delay are
independent alerts and can both appear for one purchase.

## Performance notes

Reads use `.lean()` projections and additive, non-unique indexes managed only by
`npm run migrate:indexes`. The app never calls `syncIndexes()` at startup and
the migration performs no reset, drop, or historical rewrite. `limit` is capped
at 200 so unbounded alert lists cannot be requested.

## Deferred

Customer/supplier overdue alerts, batch-level expiry, persistence, per-user
notification state, history, read/unread state, pagination cursors, and
notification delivery are outside the Dynamic Alerts UI and this API.
