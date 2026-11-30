# Graph Report - inv_system  (2026-11-30)

## Corpus Check
- 312 files · ~196,279 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .example 1, .ico 1)

## Summary
- 2529 nodes · 6835 edges · 130 communities (100 shown, 30 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 272 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `95dc89c5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- auth.service.ts
- CustomerProfile.tsx
- Purchase Controller
- app.js
- Sale Order Controller
- purchases/utils.ts
- SuppliersView
- alert.service.js
- units.ts
- migrate-auth-tenancy.js
- Sales Orders View
- OrdersTable.tsx
- Product Controller
- PurchasesView.tsx
- Package Group
- SalesOrdersView.tsx
- brands/index.ts
- PurchaseItemsTableProps
- supplier.controller.js
- Brand Controller
- suppliers/utils.ts
- financials.js
- EditSupplierDialog.tsx
- inventory/page.tsx
- Supplier Detail Data
- auth.routes.js
- CustomersView.tsx
- Dashboard Utilities
- mongoose
- EditCustomerDialog.tsx
- Invite Service
- CreatePurchaseHeaderProps
- ProductAutocomplete
- Brands View
- react
- customer.controller.js
- customers/types.ts
- create-owner.js
- Payment Integrity Test
- alert-events.service.js
- AdjustStockPanel
- Brands Utilities
- brand.service.ts
- supplier.service.ts
- Tsconfig Group
- Units Group
- financials.js
- Password Reset Service
- BrandFormDialogProps
- alerts/index.ts
- BrandFiltersProps
- opening-balance-payments.test.js
- CustomerAutocompleteProps
- BrandDetailDialog.tsx
- Lifecycle Integrity Test
- customer.service.ts
- Auth Api
- backend/package.json
- BrandAutocomplete.tsx
- customers/utils.ts
- CustomerProfile.tsx
- alerts/utils.ts
- Origin Middleware
- enforcement.middleware.js
- AlertItemCard.tsx
- Supplier Financials Test
- products/page.tsx
- Receive Purchase Dialog
- OrderFormDialog.tsx
- apiFetch
- Customer Financials Test
- react
- Inventory Api
- Implementation Progress
- Agents Group
- next
- Skill Group
- Sales Orders Api
- Purchases Api
- Tenancy Group
- stock-integrity.test.js
- BrandStatusDialog.tsx
- Customers Table
- Supplier Filters
- Suppliers Table
- Readme Group
- SupplierPurchaseLedger.tsx
- Project Memory
- Brands Api
- Implementation Progress
- Customer Actions Menu
- OrderActionsMenuProps
- PurchasesHeaderProps
- AppShell
- Customers Api
- SupplierDetailPage.tsx
- CreatePurchaseView
- Purchase Summary Card
- EditOrderDialog.tsx
- proxy.ts
- Sales Filters
- Suppliers Header
- Suppliers Api
- Project Memory
- Agents Group
- Implementation Progress
- CustomerProfile
- alert-stream.test.js
- formatDate
- AlertsView.tsx
- subscribeAlertsStream
- suppliers/types.ts
- RecordPaymentDialog.tsx
- OrdersTableProps
- Window Group
- PurchasesToolbarProps
- Globe Group
- Next Group
- Project Memory
- File Group
- Vercel Group
- Readme Group
- Project Memory
- CustomerFiltersProps
- SalesOrdersHeader.tsx
- CreatePurchaseView.tsx
- SupplierActionsMenuProps
- CustomerInvoicesProps
- PurchasesTableProps

## God Nodes (most connected - your core abstractions)
1. `react` - 78 edges
2. `apiFetch()` - 68 edges
3. `mongoose` - 38 edges
4. `CreatePurchaseView()` - 37 edges
5. `SalesOrdersView()` - 37 edges
6. `next` - 37 edges
7. `publishAlertsChanged()` - 36 edges
8. `AppShell()` - 35 edges
9. `PurchasesView()` - 34 edges
10. `CustomersView()` - 31 edges

## Surprising Connections (you probably didn't know these)
- `Purchase Standalone Compensation` --semantically_similar_to--> `Standalone Compensation Rollback`  [INFERRED] [semantically similar]
  backend/docs/purchases-api.md → IMPLEMENTATION_PROGRESS.md
- `Preserve Existing Behavior During Redesign` --semantically_similar_to--> `Plan Then Approval Workflow`  [INFERRED] [semantically similar]
  .agents/skills/redesign-existing-projects/SKILL.md → PROJECT_MEMORY.md
- `Goods Receipt Idempotency` --semantically_similar_to--> `Payment Idempotency Key`  [INFERRED] [semantically similar]
  backend/docs/purchases-api.md → IMPLEMENTATION_PROGRESS.md
- `Public Business API Decision` --conceptually_related_to--> `Brands Enforce Tenant Auth`  [AMBIGUOUS]
  PROJECT_MEMORY.md → backend/docs/brands-api.md
- `Movement Deletion Contract` --conceptually_related_to--> `Compensating Stock Movement Reversal`  [AMBIGUOUS]
  backend/docs/inventory-api.md → IMPLEMENTATION_PROGRESS.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Window icon visual elements** — frontend_public_window_icon, frontend_public_window_window_frame, frontend_public_window_control_dots [EXTRACTED 1.00]
- **Auth And Tenancy Rollout Stack** — backend_docs_auth_api_contract, backend_docs_tenancy_foundation, backend_readme_rollout_flags, backend_docs_brands_api_enforce_tenant_auth, implementation_progress_tenant_fail_closed [INFERRED 0.85]
- **Integrity Phase Progression** — implementation_progress_phase1_financial_records, implementation_progress_phase2_payment_accounting, implementation_progress_phase3_stock_integrity, implementation_progress_phase4_lifecycle_integrity [INFERRED 0.85]
- **Payment Integrity Mechanisms** — implementation_progress_payment_record_schema, implementation_progress_idempotency_key, implementation_progress_conditional_atomic_updates, implementation_progress_opening_balance_immutability [INFERRED 0.85]

## Communities (130 total, 30 thin omitted)

### Community 0 - "auth.service.ts"
Cohesion: 0.06
Nodes (46): ForgotPasswordPage(), metadata, inter, jetbrainsMono, metadata, RootLayout(), LoginPage(), metadata (+38 more)

### Community 1 - "CustomerProfile.tsx"
Cohesion: 0.20
Nodes (17): CustomerInvoices(), CustomerOrdersLedger(), CustomerOrdersLedgerProps, exportOrders(), FILTERS, PaymentFilter, CustomerPayments(), CustomerPaymentsProps (+9 more)

### Community 2 - "Purchase Controller"
Cohesion: 0.12
Nodes (52): applyStockReceipt(), basePurchasePrice(), buildPurchaseChanges(), clamp(), cleanString(), ConflictError, createPurchase(), createReceiptEntry() (+44 more)

### Community 3 - "app.js"
Cohesion: 0.08
Nodes (52): app, mongoose, userSchema, cookieHeader(), loginAs(), request, seed(), createAuthenticatedUser() (+44 more)

### Community 4 - "Sale Order Controller"
Cohesion: 0.12
Nodes (45): applyStockAdjustments(), buildOrderChanges(), clamp(), cleanString(), ConflictError, createSaleOrder(), customerIdOf(), deleteSaleOrder() (+37 more)

### Community 5 - "purchases/utils.ts"
Cohesion: 0.18
Nodes (19): formatStockWithPieces(), ProductPicker(), handleKeyDown(), selectProduct(), PurchaseDetailDialog(), PurchaseDetailDialogProps, PurchaseItemsTable(), calculateLineTotal() (+11 more)

### Community 6 - "SuppliersView"
Cohesion: 0.10
Nodes (19): SuppliersPage(), SupplierFilters(), PAGE_SIZES, SuppliersFooter(), SuppliersFooterProps, SuppliersHeader(), EMPTY_SUMMARY, SuppliersView() (+11 more)

### Community 7 - "alert.service.js"
Cohesion: 0.08
Nodes (41): alertQuerySchema, alertsStreamHandler(), listAlertsHandler(), { z }, express, router, compareAlerts(), dedupeKey() (+33 more)

### Community 8 - "units.ts"
Cohesion: 0.07
Nodes (47): CANONICAL_PRICE_DECIMALS, convertPrice(), fromBasePieces(), normalizeUnit(), parseCanonicalPrice(), PIECES_PER_UNIT, priceForUnit(), pricePerPiece() (+39 more)

### Community 9 - "migrate-auth-tenancy.js"
Cohesion: 0.07
Nodes (37): applyBackfill(), collectCounts(), databaseNameFromUri(), main(), missingBusinessIdFilter(), mongoose, parseArgs(), path (+29 more)

### Community 10 - "Sales Orders View"
Cohesion: 0.13
Nodes (28): SalesOrdersPage(), useCustomerProfile(), load(), applyCustomerOrderMetrics(), customerMatchesOrder(), findCustomerForOrder(), phoneDigits(), SalesOrdersView() (+20 more)

### Community 11 - "OrdersTable.tsx"
Cohesion: 0.14
Nodes (12): CancelOrderDialog(), CancelOrderDialogProps, DeleteOrderDialog(), DeleteOrderDialogProps, OrderActionsMenu(), itemLabel(), OrdersTable(), SalesOrder (+4 more)

### Community 12 - "Product Controller"
Cohesion: 0.15
Nodes (28): ensureCloudinaryConfigured(), getCloudinaryConfig(), buildProductMovement(), canonicalPriceFromBody(), ConflictError, createProduct(), deleteProduct(), destroyCloudinaryImage() (+20 more)

### Community 13 - "PurchasesView.tsx"
Cohesion: 0.08
Nodes (26): DeletePurchaseDialog(), DeletePurchaseDialogProps, ACTIONS, PurchaseActionsMenu(), PurchaseActionsMenuProps, PurchasesFooter(), PurchasesFooterProps, PurchasesSummary() (+18 more)

### Community 14 - "Package Group"
Cohesion: 0.10
Nodes (26): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.4.6, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/node@^20, @types/react@^19 (+18 more)

### Community 15 - "SalesOrdersView.tsx"
Cohesion: 0.15
Nodes (25): SalesFilters(), STATUS_TABS, SalesKpis(), SalesKpisProps, handleExport(), DateFilter, DraftOrderInput, DraftOrderItemInput (+17 more)

### Community 16 - "brands/index.ts"
Cohesion: 0.33
Nodes (7): useBrands(), load(), UseBrandsOptions, BrandQueryOptions, BrandSearchResult, fetchBrands(), UpdateBrandInput

### Community 18 - "supplier.controller.js"
Cohesion: 0.16
Nodes (27): buildSupplierChanges(), cleanString(), createSupplier(), deleteSupplier(), findOwnedSupplier(), generateSupplierCode(), getNextSupplierCode(), getSupplierByCode() (+19 more)

### Community 19 - "Brand Controller"
Cohesion: 0.21
Nodes (24): cleanString(), ConflictError, createBrand(), escapeRegex(), findOwnedBrand(), getBrandById(), handleControllerError(), isTenantEnforced() (+16 more)

### Community 20 - "suppliers/utils.ts"
Cohesion: 0.19
Nodes (11): DeleteSupplierDialog(), DeleteSupplierDialogProps, SupplierActionsMenu(), SupplierKpis(), SupplierKpisProps, PayableCell(), SuppliersTable(), Supplier (+3 more)

### Community 21 - "financials.js"
Cohesion: 0.16
Nodes (26): cleanString(), OpeningBalancePaymentConflictError, OpeningBalancePaymentNotFoundError, OpeningBalancePaymentValidationError, recordOpeningBalancePayment(), scopedFilter(), buildLegacyBalancePayment(), buildPaymentLabel() (+18 more)

### Community 22 - "EditSupplierDialog.tsx"
Cohesion: 0.15
Nodes (10): EditSupplierDialog(), handleOpeningBalancePayment(), handleSubmit(), EditSupplierDialogProps, Field(), SelectShell(), toInput(), ProductMultiSelect() (+2 more)

### Community 23 - "inventory/page.tsx"
Cohesion: 0.06
Nodes (43): AdjustStockPanelProps, Direction, InventoryEmptyState(), InventoryEmptyStateProps, InventoryKpis(), InventoryKpisProps, FILTERS, MOVEMENT_BADGE_CLASS (+35 more)

### Community 24 - "Supplier Detail Data"
Cohesion: 0.13
Nodes (22): DOT_CLASSES, SupplierActivityTimelineProps, MasterProfileRow, Purchase, PurchaseDelivery, PurchaseLine, SupplierInvoiceRow, SupplierPaymentRow (+14 more)

### Community 25 - "auth.routes.js"
Cohesion: 0.07
Nodes (56): bcrypt, clearAuthCookies(), cookieOptions(), DUMMY_PASSWORD_HASH, login(), logout(), me(), refresh() (+48 more)

### Community 26 - "CustomersView.tsx"
Cohesion: 0.08
Nodes (17): CustomersPage(), CustomerFilters(), CustomersFooter(), CustomersFooterProps, CustomersHeader(), CustomersHeaderProps, CustomersView(), confirmCustomerDelete() (+9 more)

### Community 27 - "Dashboard Utilities"
Cohesion: 0.12
Nodes (39): PERIODS, SalesOverviewProps, useDashboard(), load(), fetchDashboardSnapshot(), PERIODS, ActivityItem, ActivityKind (+31 more)

### Community 28 - "mongoose"
Cohesion: 0.08
Nodes (34): adjustStock(), cleanString(), ConflictError, deleteStockMovement(), findOwnedMovement(), getMovements(), handleControllerError(), isTenantEnforced() (+26 more)

### Community 29 - "EditCustomerDialog.tsx"
Cohesion: 0.12
Nodes (20): EditCustomerDialog(), handleOpeningBalancePayment(), EditCustomerDialogProps, Field(), SelectShell(), toInput(), CITY_OPTIONS, CUSTOMER_TYPE_OPTIONS (+12 more)

### Community 30 - "Invite Service"
Cohesion: 0.18
Nodes (20): acceptInvite(), bcrypt, businessIdFor(), createInvite(), listInvites(), revokeInvite(), validateInvite(), normalizeEmail() (+12 more)

### Community 32 - "ProductAutocomplete"
Cohesion: 0.50
Nodes (4): formatPrice(), ProductAutocomplete(), handleKeyDown(), selectProduct()

### Community 33 - "Brands View"
Cohesion: 0.10
Nodes (12): BrandsPage(), BrandFilters(), BrandsFooter(), BrandsFooterProps, BrandsHeader(), BrandsHeaderProps, BrandsView(), confirmStatus() (+4 more)

### Community 34 - "react"
Cohesion: 0.08
Nodes (28): load(), AdjustStockPayload, AdjustStockResult, deleteStockMovement(), DeleteStockMovementResult, fetchInventoryProducts(), fetchStockMovements(), readJson() (+20 more)

### Community 35 - "customer.controller.js"
Cohesion: 0.15
Nodes (31): buildCustomerChanges(), CITIES, cleanString(), createCustomer(), CUSTOMER_TYPES, customerResponse(), deleteCustomer(), financialBusinessId() (+23 more)

### Community 36 - "customers/types.ts"
Cohesion: 0.19
Nodes (19): BALANCE_TABS, ROUTE_FILTER_OPTIONS, SORT_OPTIONS, STATUS_FILTER_OPTIONS, TYPE_FILTER_OPTIONS, BalanceFilter, City, CreateCustomerInput (+11 more)

### Community 37 - "create-owner.js"
Cohesion: 0.18
Nodes (14): bcrypt, main(), mongoose, normalizeEmail(), parseArgs(), path, runCreateOwner(), slugify() (+6 more)

### Community 38 - "Payment Integrity Test"
Cohesion: 0.18
Nodes (15): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), customerPayload(), loginAs() (+7 more)

### Community 39 - "alert-events.service.js"
Cohesion: 0.07
Nodes (45): isPlaceholder(), REQUIRED_SECRETS, validateAuthEnv(), http, path, startServer(), accessTokenExpiresAtMs(), addToRegistry() (+37 more)

### Community 40 - "AdjustStockPanel"
Cohesion: 0.36
Nodes (9): AdjustStockPanel(), changeDirection(), changeQuantity(), changeUnit(), clampQuantity(), handleSubmit(), stepQuantity(), adjustStock() (+1 more)

### Community 41 - "Brands Utilities"
Cohesion: 0.23
Nodes (17): BRAND_DESCRIPTION_MAX_LENGTH, BRAND_NAME_MAX_LENGTH, SORT_OPTIONS, STATUS_FILTER_OPTIONS, BrandSort, BrandStatusFilter, BrandSummary, CreateBrandInput (+9 more)

### Community 42 - "brand.service.ts"
Cohesion: 0.31
Nodes (11): BrandFormDialog(), submit(), assertOk(), createBrand(), extractBrand(), JsonObject, numberOr(), readJson() (+3 more)

### Community 43 - "supplier.service.ts"
Cohesion: 0.19
Nodes (21): AddSupplierForm(), handleSubmit(), loadCode(), resetForm(), save(), Field(), SectionCard(), load() (+13 more)

### Community 44 - "Tsconfig Group"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 45 - "Units Group"
Cohesion: 0.26
Nodes (15): assertPositiveQuantity(), CANONICAL_UNITS, convertPrice(), formatStock(), fromBasePieces(), normalizeQuantity(), parseCanonicalPrice(), parseMoneyInput() (+7 more)

### Community 46 - "financials.js"
Cohesion: 0.21
Nodes (19): evaluateCustomerCreditLimit(), nonNegativeMoney(), aggregateCustomerFinancials(), aggregateSupplierFinancials(), deriveCustomerFinancialSummary(), deriveSupplierFinancialSummary(), mongoose, nonNegativeMoney() (+11 more)

### Community 47 - "Password Reset Service"
Cohesion: 0.15
Nodes (23): bcrypt, forgotPassword(), resetPassword(), APP_URL(), escapeHtml(), formatDate(), invitationEmail(), layout() (+15 more)

### Community 49 - "alerts/index.ts"
Cohesion: 0.15
Nodes (23): AlertsContext, AlertsContextValue, AlertsProvider(), load(), emptyStreamState(), instanceFromEventId(), StreamState, assertOk() (+15 more)

### Community 51 - "opening-balance-payments.test.js"
Cohesion: 0.36
Nodes (11): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), loginAs(), payCustomer() (+3 more)

### Community 52 - "CustomerAutocompleteProps"
Cohesion: 0.24
Nodes (5): load(), fetchCustomers(), CustomerAutocompleteProps, useCustomerLookup(), load()

### Community 53 - "BrandDetailDialog.tsx"
Cohesion: 0.17
Nodes (7): BrandDetailDialog(), BrandDetailDialogProps, DetailItem(), BrandsTable(), BrandsTableProps, formatBrandDate(), formatProductCount()

### Community 54 - "Lifecycle Integrity Test"
Cohesion: 0.23
Nodes (9): cookieHeader(), createApiProduct(), createApiSupplier(), loginAs(), purchasePayload(), randomSuffix(), request, seedProduct() (+1 more)

### Community 55 - "customer.service.ts"
Cohesion: 0.20
Nodes (20): AddCustomerPage(), AddCustomerForm(), handleSubmit(), loadCode(), resetForm(), EMPTY_FORM, Field(), SectionCard() (+12 more)

### Community 56 - "Auth Api"
Cohesion: 0.14
Nodes (14): Auth API Contract, Auth Identity Model, Invite Role Rules, Auth OpenAPI Contract, Origin And Referer Check, Password Reset Flow, Auth Phase 3 Endpoints, Auth Rate Limits (+6 more)

### Community 57 - "backend/package.json"
Cohesion: 0.05
Nodes (45): dependencies, bcryptjs@^2.4.3, cloudinary@^2.5.1, cookie-parser@^1.4.7, cors@^2.8.5, dotenv@^16.6.1, express@^4.21.2, express-rate-limit@^8.7.5 (+37 more)

### Community 60 - "BrandAutocomplete.tsx"
Cohesion: 0.14
Nodes (12): BrandAutocomplete(), handleKeyDown(), selectBrand(), BrandAutocompleteProps, DropdownPosition, BrandSelectProps, BRAND_SEARCH_LIMIT, dedupeBrands() (+4 more)

### Community 61 - "customers/utils.ts"
Cohesion: 0.20
Nodes (12): CustomerActionsMenu(), CustomerKpis(), CustomerKpisProps, CustomersTable(), OutstandingCell(), DeleteCustomerDialogProps, Customer, formatNumber() (+4 more)

### Community 62 - "CustomerProfile.tsx"
Cohesion: 0.16
Nodes (20): CustomerAccountDossier(), CustomerAccountDossierProps, DetailRow(), TONE_CLASSES, CustomerNotes(), CustomerNotesProps, TONE_CLASSES, CustomerProfileProps (+12 more)

### Community 63 - "alerts/utils.ts"
Cohesion: 0.14
Nodes (21): AlertMetric, CATEGORY_METRIC_PRIORITY, CATEGORY_VALUES, ENTITY_VALUES, formatCurrency(), formatMetricNumber(), formatMetricValue(), formatPercentage() (+13 more)

### Community 66 - "Origin Middleware"
Cohesion: 0.12
Nodes (15): allowedOrigins, cookieParser, cors, express, helmet, requireRole(), allowedOrigins(), checkOrigin() (+7 more)

### Community 67 - "enforcement.middleware.js"
Cohesion: 0.33
Nodes (7): enforceTenantAuth(), hasValidBusinessContext(), isEnabled(), requireRoleWhenEnforced(), express, router, express

### Community 68 - "AlertItemCard.tsx"
Cohesion: 0.15
Nodes (19): AlertItemCard(), ACTION_LABELS, CATEGORY_ICONS, CATEGORY_LABELS, CURRENCY_METRIC_KEYS, DATE_METRIC_KEYS, ENTITY_LABELS, METRIC_LABELS (+11 more)

### Community 69 - "Supplier Financials Test"
Cohesion: 0.33
Nodes (10): cookieHeader(), createProduct(), createPurchase(), createSupplier(), item(), loginAs(), purchasePayload(), randomSuffix() (+2 more)

### Community 70 - "products/page.tsx"
Cohesion: 0.21
Nodes (15): parseMoneyInput(), DetailItem(), Flag(), ProductDetailModal(), handleDelete(), ProductDetailModalProps, ProductsPage(), ProductsPageContent() (+7 more)

### Community 71 - "Receive Purchase Dialog"
Cohesion: 0.24
Nodes (8): initialValues(), itemKey(), ReceivedValues, ReceivePurchaseDialog(), handleSubmit(), receiveAll(), ReceivePurchaseDialogProps, PurchaseReceiveInput

### Community 72 - "OrderFormDialog.tsx"
Cohesion: 0.09
Nodes (27): CustomerAutocomplete(), handleKeyDown(), selectCustomer(), NewOrderDialog(), NewOrderDialogProps, canonicalSalePrice(), EditableItem, emptyItem() (+19 more)

### Community 73 - "apiFetch"
Cohesion: 0.14
Nodes (30): apiFetch(), isAuthEndpoint(), isBrowser(), isPublicAuthPath(), redirectToExpiredSession(), refreshSession(), PurchasesPage(), save() (+22 more)

### Community 75 - "Customer Financials Test"
Cohesion: 0.35
Nodes (9): cookieHeader(), createCustomer(), createProduct(), createSale(), customerPayload(), loginAs(), randomSuffix(), request (+1 more)

### Community 76 - "react"
Cohesion: 0.17
Nodes (10): PurchaseContextCard(), PurchaseContextCardProps, PurchasePreviewDialog(), PurchaseSummaryCard(), SupplierAutocomplete(), handleKeyDown(), selectSupplier(), SupplierAutocompleteProps (+2 more)

### Community 77 - "Inventory Api"
Cohesion: 0.20
Nodes (10): Adjust Stock Endpoint, Inventory API Contract, Movement Flavor Breakdown, Movement Deletion Contract, Stock Movement Ledger, Movement Party Name Snapshot, Compensating Stock Movement Reversal, Immutable Stock Movements (+2 more)

### Community 78 - "Implementation Progress"
Cohesion: 0.20
Nodes (9): Purchase Standalone Compensation, Centralized Financial Recalculation, Standalone Compensation Rollback, Opening Balance Immutability, Phase 1 Customer And Supplier Financial Records, roundMoney Helper, runWithSession Helper, Serialized Recomputation Queue (+1 more)

### Community 79 - "Agents Group"
Cohesion: 0.20
Nodes (8): Cloudinary Upload Requirements, Feature Based Architecture, Next.js Breaking Changes Notice, Frontend Agent Rules, API Service Layer Rules, State Management Priority, TypeScript Rules, Cloudinary Configuration

### Community 81 - "next"
Cohesion: 0.15
Nodes (17): formatRs(), DashboardPage(), CriticalLowStock(), DashboardKpis(), Trend(), DashboardQuickActions(), DashboardView(), DataSourceStrip() (+9 more)

### Community 82 - "Skill Group"
Cohesion: 0.22
Nodes (6): Design Audit, Fix Priority, Redesign Skill, Scan Diagnose Fix Workflow, Upgrade Techniques, Read Memory First Workflow

### Community 83 - "Sales Orders Api"
Cohesion: 0.22
Nodes (6): Brand Status Endpoint, Base Piece Stock Behavior, Sale Order Cancellation Behavior, Sales Orders API Contract, Sale Order Pricing Behavior, Piece Box Carton Conversion

### Community 84 - "Purchases Api"
Cohesion: 0.22
Nodes (9): Purchase Server Actor Names, Purchases API Contract, Purchase Payment Endpoint, Purchase Price Basis, Purchase Pricing Behavior, Purchase Number Generator, Goods Receipt Idempotency, Purchase Stock Receiving (+1 more)

### Community 85 - "Tenancy Group"
Cohesion: 0.22
Nodes (8): businessId Isolation Boundary, Planned Compound Unique Indexes, Tenancy Foundation Phase 5, Tenant Helpers, Index Migration Script, Auth Tenancy Migration, Planned Number Generator Scoping, Tenant Migration Operator Checklist

### Community 86 - "stock-integrity.test.js"
Cohesion: 0.06
Nodes (32): mongoose, purchaseItemSchema, purchaseReceiptSchema, purchaseSchema, mongoose, saleOrderCreditSchema, saleOrderFinancialsSchema, saleOrderItemSchema (+24 more)

### Community 91 - "Readme Group"
Cohesion: 0.25
Nodes (8): First Owner Bootstrap Contract, Auth Phase 8 Deferrals, Auth Foundation Phase 2, First Owner Bootstrap, Backend Phase 8 Deferrals, Backend Rollout Flags, Backend StockFlow API, Test Database Guard

### Community 92 - "SupplierPurchaseLedger.tsx"
Cohesion: 0.25
Nodes (10): priceBasisLabel(), PROFILE_BUTTON_SECONDARY, exportPurchases(), FILTERS, PurchaseRow(), STATUS_TONES, StatusFilter, SupplierPurchaseLedger() (+2 more)

### Community 94 - "Project Memory"
Cohesion: 0.25
Nodes (7): Products And Inventory Under app, Auth And Tenancy State, Verified Current State Snapshot, Known Bugs Issues And Risks, Business Models Overview, Stale Documentation Risk, StockFlow Tech Stack

### Community 95 - "Brands Api"
Cohesion: 0.29
Nodes (7): Brand DTO, Brands API Contract, Cross Business Brand Returns 404, Brands Enforce Tenant Auth, Brand Product Relationship, Brand Search And Pagination, Phase 6A Product And Inventory Enforcement

### Community 96 - "Implementation Progress"
Cohesion: 0.29
Nodes (6): Sale Order Endpoints, Sale Payment Stock Invariance, Conditional Atomic Payment Updates, Legacy Paid Balance Migration, Embedded Payment Record Schema, Phase 2 Internal Payment Accounting

### Community 101 - "AppShell"
Cohesion: 0.19
Nodes (11): AppShell(), intelligenceMenu, mainMenu, NavGroup(), NavItem, roleLabel(), SidebarIcon(), sidebarIcons (+3 more)

### Community 102 - "Customers Api"
Cohesion: 0.33
Nodes (6): Customers API Contract, Customer Create Rules, Customer DTO, Customer Ledger Code, Customer Phone Normalization, Customer Update Preservation

### Community 103 - "SupplierDetailPage.tsx"
Cohesion: 0.12
Nodes (26): SupplierProfilePage(), BADGE_TONES, METRIC_SURFACES, PROFILE_BUTTON_DANGER_ICON, PROFILE_BUTTON_ICON, PROFILE_BUTTON_PRIMARY, PROFILE_BUTTON_QUIET, PROFILE_METRIC_GRID (+18 more)

### Community 105 - "CreatePurchaseView"
Cohesion: 0.24
Nodes (18): availableStock(), CreatePurchaseView(), addProductRow(), handleBarcodeScan(), handleProductSelect(), handlePurchaseDateChange(), handleRemoveItem(), handleSupplierQueryChange() (+10 more)

### Community 107 - "EditOrderDialog.tsx"
Cohesion: 0.40
Nodes (3): EditOrderDialog(), EditOrderDialogProps, draftOrderFromSalesOrder()

### Community 108 - "proxy.ts"
Cohesion: 0.47
Nodes (5): config, hasAuthCookie(), isPublicPath(), proxy(), PUBLIC_PATHS

### Community 111 - "Suppliers Api"
Cohesion: 0.40
Nodes (5): Supplier Code Generator, Suppliers API Contract, Supplier DTO, Supplier Product ID Pruning, Supplier Update Preservation

### Community 113 - "Project Memory"
Cohesion: 0.40
Nodes (5): Auth Phases 1 And 2, Invite Only Registration, JWT Refresh Session Lifecycle, Phase 8 Auth Deferrals, Auth And Tenant Rollout Flags

### Community 116 - "Implementation Progress"
Cohesion: 0.50
Nodes (4): Conditional Role Authorization, Lifecycle Transition Rules, Phase 4 Sales And Purchase Lifecycle Integrity, Tenant Fail Closed

### Community 117 - "CustomerProfile"
Cohesion: 0.25
Nodes (6): CustomerProfilePage(), CustomerProfile(), handleCreateSale(), handleDeleteCustomer(), handleRecordPayment(), ProfileErrorState()

### Community 118 - "alert-stream.test.js"
Cohesion: 0.17
Nodes (12): revokeSessionBySid(), authFor(), frameOf(), fs, makeRequest(), makeResponse(), mongoose, openStream() (+4 more)

### Community 119 - "formatDate"
Cohesion: 0.25
Nodes (7): DateTextInput(), commit(), DateTextInputProps, PurchaseReceiptsDialog(), PurchaseReceiptsDialogProps, formatDate(), toIsoDate()

### Community 120 - "AlertsView.tsx"
Cohesion: 0.38
Nodes (7): NotificationsPage(), AlertsHeader(), AlertsList(), AlertsView(), useAlerts(), formatAlertCount(), formatAlertTime()

### Community 121 - "subscribeAlertsStream"
Cohesion: 0.36
Nodes (7): integerOr(), parseFrame(), subscribeAlertsStream(), connect(), notifyClose(), processFrame(), scheduleReconnect()

### Community 122 - "suppliers/types.ts"
Cohesion: 0.16
Nodes (23): EMPTY_FORM, FieldProps, PAYABLE_TABS, GRACE_DAY_OPTIONS, HUB_OPTIONS, PAYMENT_TERM_OPTIONS, REGION_FILTER_OPTIONS, SORT_OPTIONS (+15 more)

### Community 123 - "RecordPaymentDialog.tsx"
Cohesion: 0.33
Nodes (3): newPaymentKey(), RecordPaymentDialog(), RecordPaymentDialogProps

### Community 125 - "Window Group"
Cohesion: 1.00
Nodes (3): Three window-control dots depicted in the icon, Window Icon SVG (16x16 gray line-art), Window frame glyph depicted in the icon

### Community 139 - "CreatePurchaseView.tsx"
Cohesion: 0.18
Nodes (12): CreatePurchaseHeader(), PurchasePreviewDialogProps, PAYMENT_METHODS, PURCHASE_FORM_STATUSES, UNIT_OPTIONS, CreatePurchasePayload, CreatePurchaseStatus, PurchaseDto (+4 more)

## Ambiguous Edges - Review These
- `Movement Deletion Contract` → `Compensating Stock Movement Reversal`  [AMBIGUOUS]
  backend/docs/inventory-api.md · relation: conceptually_related_to
- `Public Business API Decision` → `Brands Enforce Tenant Auth`  [AMBIGUOUS]
  PROJECT_MEMORY.md · relation: conceptually_related_to

## Knowledge Gaps
- **79 isolated node(s):** `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization`, `Customer Update Preservation`, `Supplier Code Generator` (+74 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 748 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `auth.service.ts`, `CustomerProfile.tsx`, `purchases/utils.ts`, `SuppliersView`, `units.ts`, `Sales Orders View`, `CreatePurchaseView.tsx`, `OrdersTable.tsx`, `PurchasesView.tsx`, `Package Group`, `SalesOrdersView.tsx`, `brands/index.ts`, `suppliers/utils.ts`, `EditSupplierDialog.tsx`, `inventory/page.tsx`, `CustomersView.tsx`, `Dashboard Utilities`, `EditCustomerDialog.tsx`, `Brands View`, `customers/types.ts`, `Brands Utilities`, `alerts/index.ts`, `CustomerAutocompleteProps`, `BrandDetailDialog.tsx`, `customer.service.ts`, `BrandAutocomplete.tsx`, `customers/utils.ts`, `CustomerProfile.tsx`, `products/page.tsx`, `Receive Purchase Dialog`, `OrderFormDialog.tsx`, `react`, `BrandStatusDialog.tsx`, `SupplierPurchaseLedger.tsx`, `AppShell`, `SupplierDetailPage.tsx`, `CustomerProfile`, `formatDate`, `suppliers/types.ts`, `RecordPaymentDialog.tsx`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **What connects `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization` to the rest of the system?**
  _79 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `auth.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `auth.service.ts`, `react`, `AlertItemCard.tsx`, `AppShell`, `products/page.tsx`, `suppliers/types.ts`, `units.ts`, `SupplierDetailPage.tsx`, `SuppliersView`, `CreatePurchaseView.tsx`, `proxy.ts`, `PurchasesView.tsx`, `Package Group`, `SalesOrdersView.tsx`, `customer.service.ts`, `CustomersView.tsx`, `BrandAutocomplete.tsx`, `CustomerProfile.tsx`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `Purchase Controller` be split into smaller, more focused modules?**
  _Cohesion score 0.1185792349726776 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Movement Deletion Contract` and `Compensating Stock Movement Reversal`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Public Business API Decision` and `Brands Enforce Tenant Auth`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._