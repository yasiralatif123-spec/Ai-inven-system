# Graph Report - inv_system  (2026-11-30)

## Corpus Check
- 312 files · ~196,066 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .example 1, .ico 1)

## Summary
- 2526 nodes · 6829 edges · 145 communities (115 shown, 30 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 272 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `59bb9fd5`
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
- EditProductModal.tsx
- migrate-indexes.js
- Sales Orders View
- OrdersTable.tsx
- Product Controller
- PurchasesView.tsx
- Package Group
- SalesOrdersView.tsx
- apiFetch
- EditProductModal
- supplier.controller.js
- Brand Controller
- suppliers/utils.ts
- financials.js
- AddSupplierForm.tsx
- inventory/page.tsx
- Supplier Detail Data
- Auth Controller
- CustomersView
- Dashboard Utilities
- inventory.controller.js
- EditSupplierDialog.tsx
- Invite Service
- Auth Validator
- Pricing Contract Test
- Brands View
- products/types.ts
- customer.controller.js
- customers/types.ts
- create-owner.js
- Payment Integrity Test
- alert-events.service.js
- inventory.service.ts
- Brands Utilities
- Brand Service
- supplier.service.ts
- Tsconfig Group
- Units Group
- financials.js
- Password Reset Service
- AdjustStockPanel.tsx
- alerts/index.ts
- brands/types.ts
- opening-balance-payments.test.js
- CustomerAutocompleteProps
- BrandDetailDialog.tsx
- Lifecycle Integrity Test
- customer.service.ts
- Auth Api
- backend/package.json
- User Controller
- alert-engine.test.js
- BrandAutocomplete.tsx
- customers/utils.ts
- CustomerProfile.tsx
- alerts/utils.ts
- migrate-auth-tenancy.js
- mongoose
- Origin Middleware
- enforcement.middleware.js
- AlertItemCard.tsx
- Supplier Financials Test
- products/page.tsx
- Receive Purchase Dialog
- OrderFormDialog.tsx
- apiFetch
- ProductAutocompleteProps
- Customer Financials Test
- react
- Inventory Api
- Implementation Progress
- Agents Group
- SupplierDetailSummary.tsx
- next
- Skill Group
- Sales Orders Api
- Purchases Api
- Tenancy Group
- stock-integrity.test.js
- Brand
- Customers Table
- Supplier Filters
- Suppliers Table
- Readme Group
- SupplierPurchaseLedger.tsx
- Templates Group
- Project Memory
- Brands Api
- Implementation Progress
- SalesOverview.tsx
- Customer Actions Menu
- OrderActionsMenuProps
- PurchasesHeaderProps
- AppShell
- Customers Api
- SupplierDetailPage.tsx
- Purchase Context Card
- CreatePurchaseView
- Purchase Summary Card
- EditOrderDialog.tsx
- proxy.ts
- Sales Filters
- Suppliers Header
- Suppliers Api
- lifecycle.js
- Project Memory
- Agents Group
- units.ts
- Implementation Progress
- SupplierDetailPage.tsx
- alert-stream.test.js
- formatDate
- AlertsView.tsx
- subscribeAlertsStream
- suppliers/types.ts
- RecordPaymentDialog.tsx
- OrdersTableProps
- Window Group
- PurchasesToolbarProps
- CustomersView.tsx
- Globe Group
- Next Group
- Project Memory
- File Group
- Vercel Group
- Readme Group
- Project Memory
- CustomerFiltersProps
- PurchasesFooter.tsx
- SalesOrdersHeader.tsx
- purchases/types.ts
- ProductDetailModalProps
- SupplierActionsMenuProps
- CustomerInvoicesProps
- PurchasesTableProps
- NewOrderDialogProps

## God Nodes (most connected - your core abstractions)
1. `react` - 78 edges
2. `apiFetch()` - 68 edges
3. `mongoose` - 38 edges
4. `SalesOrdersView()` - 37 edges
5. `CreatePurchaseView()` - 37 edges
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

## Communities (145 total, 30 thin omitted)

### Community 0 - "auth.service.ts"
Cohesion: 0.06
Nodes (46): ForgotPasswordPage(), metadata, inter, jetbrainsMono, metadata, RootLayout(), LoginPage(), metadata (+38 more)

### Community 1 - "CustomerProfile.tsx"
Cohesion: 0.15
Nodes (23): priceBasisLabel(), CustomerInvoices(), CustomerOrdersLedger(), CustomerOrdersLedgerProps, exportOrders(), FILTERS, PaymentFilter, CustomerPayments() (+15 more)

### Community 2 - "Purchase Controller"
Cohesion: 0.11
Nodes (54): applyStockReceipt(), basePurchasePrice(), buildPurchaseChanges(), clamp(), cleanString(), ConflictError, createPurchase(), createReceiptEntry() (+46 more)

### Community 3 - "app.js"
Cohesion: 0.08
Nodes (36): allowedOrigins, app, cookieParser, cors, express, helmet, mongoose, refreshSessionSchema (+28 more)

### Community 4 - "Sale Order Controller"
Cohesion: 0.14
Nodes (41): applyStockAdjustments(), buildOrderChanges(), clamp(), cleanString(), ConflictError, createSaleOrder(), customerIdOf(), deleteSaleOrder() (+33 more)

### Community 5 - "purchases/utils.ts"
Cohesion: 0.12
Nodes (23): formatStockWithPieces(), toBasePieces(), ProductPicker(), handleKeyDown(), selectProduct(), PurchaseDetailDialog(), PurchaseDetailDialogProps, PurchaseItemsTable() (+15 more)

### Community 6 - "SuppliersView"
Cohesion: 0.12
Nodes (16): SuppliersPage(), SupplierFilters(), SuppliersHeader(), EMPTY_SUMMARY, SuppliersView(), applySupplierList(), confirmSupplierDelete(), handleExport() (+8 more)

### Community 7 - "alert.service.js"
Cohesion: 0.11
Nodes (31): alertQuerySchema, alertsStreamHandler(), listAlertsHandler(), { z }, express, router, compareAlerts(), dedupeKey() (+23 more)

### Community 8 - "EditProductModal.tsx"
Cohesion: 0.16
Nodes (16): initialForm, buildInitialForm(), CatalogStatus, EditProductModalProps, FormState, toDateInput(), CanonicalPrices, canonicalPricesFromProduct() (+8 more)

### Community 9 - "migrate-indexes.js"
Cohesion: 0.20
Nodes (16): ALERT_INDEXES, databaseNameFromUri(), findCompoundUniqueIndex(), findOldGlobalUniqueIndex(), getIndexes(), main(), mongoose, parseArgs() (+8 more)

### Community 10 - "Sales Orders View"
Cohesion: 0.16
Nodes (23): SalesOrdersPage(), handleCreateSale(), handleRecordPayment(), SalesOrdersView(), handleCancelConfirm(), handleCreateOrder(), handleDeleteOrder(), handleRecordPayment() (+15 more)

### Community 11 - "OrdersTable.tsx"
Cohesion: 0.14
Nodes (13): CancelOrderDialog(), CancelOrderDialogProps, DeleteOrderDialog(), DeleteOrderDialogProps, OrderActionsMenu(), itemLabel(), OrdersTable(), SalesOrder (+5 more)

### Community 12 - "Product Controller"
Cohesion: 0.13
Nodes (31): ensureCloudinaryConfigured(), getCloudinaryConfig(), buildProductMovement(), canonicalPriceFromBody(), ConflictError, createProduct(), deleteProduct(), destroyCloudinaryImage() (+23 more)

### Community 13 - "PurchasesView.tsx"
Cohesion: 0.12
Nodes (21): DeletePurchaseDialog(), DeletePurchaseDialogProps, ACTIONS, PurchaseActionsMenu(), PurchaseActionsMenuProps, PurchasesSummary(), PurchasesSummaryProps, PurchasesTable() (+13 more)

### Community 14 - "Package Group"
Cohesion: 0.08
Nodes (30): eslintConfig, dependencies, next@16.4.6, react@19.3.0, react-dom@19.3.0, devDependencies, eslint@^9, eslint-config-next@16.4.6 (+22 more)

### Community 15 - "SalesOrdersView.tsx"
Cohesion: 0.14
Nodes (27): NewOrderDialog(), SalesFilters(), STATUS_TABS, SalesKpis(), SalesKpisProps, handleExport(), DateFilter, DraftOrderInput (+19 more)

### Community 16 - "apiFetch"
Cohesion: 0.22
Nodes (21): apiFetch(), isAuthEndpoint(), isBrowser(), isPublicAuthPath(), redirectToExpiredSession(), refreshSession(), handleDeleteCustomer(), confirmCustomerDelete() (+13 more)

### Community 17 - "EditProductModal"
Cohesion: 0.14
Nodes (17): AddProductForm(), resetForm(), setPrice(), setPriceUnit(), submit(), AddProductPage(), blankForm(), emptyCanonicalPrices() (+9 more)

### Community 18 - "supplier.controller.js"
Cohesion: 0.16
Nodes (27): buildSupplierChanges(), cleanString(), createSupplier(), deleteSupplier(), findOwnedSupplier(), generateSupplierCode(), getNextSupplierCode(), getSupplierByCode() (+19 more)

### Community 19 - "Brand Controller"
Cohesion: 0.21
Nodes (24): cleanString(), ConflictError, createBrand(), escapeRegex(), findOwnedBrand(), getBrandById(), handleControllerError(), isTenantEnforced() (+16 more)

### Community 20 - "suppliers/utils.ts"
Cohesion: 0.14
Nodes (14): DeleteSupplierDialog(), DeleteSupplierDialogProps, SupplierActionsMenu(), SupplierKpis(), SupplierKpisProps, PAGE_SIZES, SuppliersFooter(), SuppliersFooterProps (+6 more)

### Community 21 - "financials.js"
Cohesion: 0.16
Nodes (26): cleanString(), OpeningBalancePaymentConflictError, OpeningBalancePaymentNotFoundError, OpeningBalancePaymentValidationError, recordOpeningBalancePayment(), scopedFilter(), buildLegacyBalancePayment(), buildPaymentLabel() (+18 more)

### Community 22 - "AddSupplierForm.tsx"
Cohesion: 0.16
Nodes (11): AddSupplierPage(), AddSupplierForm(), handleSubmit(), loadCode(), resetForm(), save(), Field(), SectionCard() (+3 more)

### Community 23 - "inventory/page.tsx"
Cohesion: 0.12
Nodes (22): InventoryEmptyState(), InventoryEmptyStateProps, InventoryKpis(), InventoryKpisProps, MovementsLedger(), StockTable(), InventoryPage(), handleAdjusted() (+14 more)

### Community 24 - "Supplier Detail Data"
Cohesion: 0.13
Nodes (22): DOT_CLASSES, SupplierActivityTimelineProps, Purchase, PurchaseDelivery, PurchaseLine, PurchaseStatus, SupplierInvoiceRow, SupplierPaymentRow (+14 more)

### Community 25 - "Auth Controller"
Cohesion: 0.17
Nodes (25): bcrypt, clearAuthCookies(), cookieOptions(), DUMMY_PASSWORD_HASH, login(), logout(), me(), refresh() (+17 more)

### Community 26 - "CustomersView"
Cohesion: 0.13
Nodes (7): CustomersView(), handleExport(), csvCell(), customersToCsv(), downloadCsv(), filterCustomers(), getCustomerSummary()

### Community 27 - "Dashboard Utilities"
Cohesion: 0.17
Nodes (26): load(), fetchDashboardSnapshot(), PERIODS, SalesPeriod, ActivitySeed, addDays(), collectLowStockRows(), getActivityItems() (+18 more)

### Community 28 - "inventory.controller.js"
Cohesion: 0.16
Nodes (21): adjustStock(), cleanString(), ConflictError, deleteStockMovement(), findOwnedMovement(), getMovements(), handleControllerError(), isTenantEnforced() (+13 more)

### Community 29 - "EditSupplierDialog.tsx"
Cohesion: 0.11
Nodes (18): OPENING_BALANCE_PAYMENT_METHODS, formatDate(), formatRs(), newPaymentKey(), OpeningBalancePaymentSection(), handleSubmit(), OpeningBalancePaymentSectionProps, OpeningBalancePaymentInput (+10 more)

### Community 30 - "Invite Service"
Cohesion: 0.18
Nodes (19): acceptInvite(), bcrypt, businessIdFor(), createInvite(), listInvites(), revokeInvite(), validateInvite(), normalizeEmail() (+11 more)

### Community 31 - "Auth Validator"
Cohesion: 0.13
Nodes (21): clientIp(), createLimiter(), forgotPasswordLimiter, inviteValidateLimiter, loginLimiter, optionsFor(), { rateLimit, ipKeyGenerator }, refreshLimiter (+13 more)

### Community 32 - "Pricing Contract Test"
Cohesion: 0.09
Nodes (27): authTokenSchema, mongoose, customerSchema, mongoose, mongoose, paymentRecordSchema, paymentRecordsField, mongoose (+19 more)

### Community 33 - "Brands View"
Cohesion: 0.11
Nodes (10): BrandsPage(), BrandFilters(), BrandsHeader(), BrandsHeaderProps, BrandStatusDialog(), BrandsView(), confirmStatus(), FormState (+2 more)

### Community 34 - "products/types.ts"
Cohesion: 0.18
Nodes (9): parseMoneyInput(), Product, DropdownPosition, ProductPickerProps, DropdownPosition, formatPrice(), DropdownPosition, ProductMultiSelectProps (+1 more)

### Community 35 - "customer.controller.js"
Cohesion: 0.15
Nodes (31): buildCustomerChanges(), CITIES, cleanString(), createCustomer(), CUSTOMER_TYPES, customerResponse(), deleteCustomer(), financialBusinessId() (+23 more)

### Community 36 - "customers/types.ts"
Cohesion: 0.26
Nodes (12): City, CreateCustomerInput, CreditStatus, CustomerDto, CustomerFilters, CustomerRoute, CustomerStatus, CustomerSummary (+4 more)

### Community 37 - "create-owner.js"
Cohesion: 0.15
Nodes (16): bcrypt, main(), mongoose, normalizeEmail(), parseArgs(), path, runCreateOwner(), slugify() (+8 more)

### Community 38 - "Payment Integrity Test"
Cohesion: 0.18
Nodes (15): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), customerPayload(), loginAs() (+7 more)

### Community 39 - "alert-events.service.js"
Cohesion: 0.07
Nodes (45): isPlaceholder(), REQUIRED_SECRETS, validateAuthEnv(), http, path, startServer(), accessTokenExpiresAtMs(), addToRegistry() (+37 more)

### Community 40 - "inventory.service.ts"
Cohesion: 0.15
Nodes (18): AdjustStockPanel(), changeDirection(), changeQuantity(), changeUnit(), clampQuantity(), handleSubmit(), stepQuantity(), StockMovementDto (+10 more)

### Community 41 - "Brands Utilities"
Cohesion: 0.19
Nodes (15): BrandFormDialog(), submit(), BrandFormDialogProps, BRAND_DESCRIPTION_MAX_LENGTH, BRAND_NAME_MAX_LENGTH, CreateBrandInput, asBoolean(), asNumber() (+7 more)

### Community 42 - "Brand Service"
Cohesion: 0.22
Nodes (18): useBrands(), load(), UseBrandsOptions, assertOk(), BrandQueryOptions, BrandSearchResult, createBrand(), extractBrand() (+10 more)

### Community 43 - "supplier.service.ts"
Cohesion: 0.29
Nodes (16): usePurchaseLookups(), loadProducts(), loadSuppliers(), assertOk(), createSupplier(), deleteSupplier(), fetchNextSupplierCode(), fetchSupplier() (+8 more)

### Community 44 - "Tsconfig Group"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 45 - "Units Group"
Cohesion: 0.26
Nodes (15): assertPositiveQuantity(), CANONICAL_UNITS, convertPrice(), formatStock(), fromBasePieces(), normalizeQuantity(), parseCanonicalPrice(), parseMoneyInput() (+7 more)

### Community 46 - "financials.js"
Cohesion: 0.22
Nodes (19): evaluateCustomerCreditLimit(), nonNegativeMoney(), aggregateCustomerFinancials(), aggregateSupplierFinancials(), deriveCustomerFinancialSummary(), deriveSupplierFinancialSummary(), mongoose, nonNegativeMoney() (+11 more)

### Community 47 - "Password Reset Service"
Cohesion: 0.22
Nodes (13): bcrypt, forgotPassword(), resetPassword(), isConfigured(), { Resend }, resendClient(), sendEmail(), consumePasswordResetToken() (+5 more)

### Community 48 - "AdjustStockPanel.tsx"
Cohesion: 0.09
Nodes (21): AdjustStockPanelProps, Direction, FILTERS, MOVEMENT_BADGE_CLASS, MOVEMENT_ROW_CLASS, MovementFilter, MovementsLedgerProps, SEVERITY_ORDER (+13 more)

### Community 49 - "alerts/index.ts"
Cohesion: 0.15
Nodes (23): AlertsContext, AlertsContextValue, AlertsProvider(), load(), emptyStreamState(), instanceFromEventId(), StreamState, assertOk() (+15 more)

### Community 50 - "brands/types.ts"
Cohesion: 0.18
Nodes (8): BrandFiltersProps, BrandsFooter(), BrandsFooterProps, PAGE_SIZES, SORT_OPTIONS, STATUS_FILTER_OPTIONS, BrandSort, BrandStatusFilter

### Community 51 - "opening-balance-payments.test.js"
Cohesion: 0.36
Nodes (11): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), loginAs(), payCustomer() (+3 more)

### Community 52 - "CustomerAutocompleteProps"
Cohesion: 0.25
Nodes (4): CustomerAutocomplete(), handleKeyDown(), selectCustomer(), CustomerAutocompleteProps

### Community 53 - "BrandDetailDialog.tsx"
Cohesion: 0.17
Nodes (7): BrandDetailDialog(), BrandDetailDialogProps, DetailItem(), BrandsTable(), BrandsTableProps, formatBrandDate(), formatProductCount()

### Community 54 - "Lifecycle Integrity Test"
Cohesion: 0.22
Nodes (10): cookieHeader(), createApiProduct(), createApiSupplier(), loginAs(), purchasePayload(), randomSuffix(), request, seedAuth() (+2 more)

### Community 55 - "customer.service.ts"
Cohesion: 0.14
Nodes (21): AddCustomerForm(), handleSubmit(), loadCode(), resetForm(), EMPTY_FORM, Field(), SectionCard(), SelectShell() (+13 more)

### Community 56 - "Auth Api"
Cohesion: 0.14
Nodes (14): Auth API Contract, Auth Identity Model, Invite Role Rules, Auth OpenAPI Contract, Origin And Referer Check, Password Reset Flow, Auth Phase 3 Endpoints, Auth Rate Limits (+6 more)

### Community 57 - "backend/package.json"
Cohesion: 0.06
Nodes (43): dependencies, bcryptjs@^2.4.3, cloudinary@^2.5.1, cookie-parser@^1.4.7, cors@^2.8.5, dotenv@^16.6.1, express@^4.21.2, express-rate-limit@^8.7.5 (+35 more)

### Community 58 - "User Controller"
Cohesion: 0.31
Nodes (11): businessIdFor(), canManage(), changeRole(), deactivateUser(), listUsers(), authenticate(), getAccessToken(), findActiveSessionBySid() (+3 more)

### Community 59 - "alert-engine.test.js"
Cohesion: 0.15
Nodes (10): makeCustomer(), makeProduct(), makePurchase(), makeSale(), makeSupplier(), mongoose, nextSuffix(), NOW (+2 more)

### Community 60 - "BrandAutocomplete.tsx"
Cohesion: 0.19
Nodes (9): BrandAutocomplete(), handleKeyDown(), selectBrand(), BrandAutocompleteProps, DropdownPosition, BRAND_SEARCH_LIMIT, dedupeBrands(), useBrandSearch() (+1 more)

### Community 61 - "customers/utils.ts"
Cohesion: 0.14
Nodes (19): CustomerActionsMenu(), CustomerKpis(), CustomerKpisProps, CustomersTable(), OutstandingCell(), DeleteCustomerDialogProps, useCustomerProfile(), load() (+11 more)

### Community 62 - "CustomerProfile.tsx"
Cohesion: 0.18
Nodes (17): CustomerAccountDossier(), CustomerAccountDossierProps, DetailRow(), TONE_CLASSES, CustomerNotes(), CustomerNotesProps, TONE_CLASSES, CustomerProfileSummary() (+9 more)

### Community 63 - "alerts/utils.ts"
Cohesion: 0.15
Nodes (20): AlertMetric, CATEGORY_METRIC_PRIORITY, CATEGORY_VALUES, ENTITY_VALUES, formatCurrency(), formatMetricNumber(), formatMetricValue(), formatPercentage() (+12 more)

### Community 64 - "migrate-auth-tenancy.js"
Cohesion: 0.27
Nodes (12): applyBackfill(), collectCounts(), databaseNameFromUri(), main(), missingBusinessIdFilter(), mongoose, parseArgs(), path (+4 more)

### Community 65 - "mongoose"
Cohesion: 0.18
Nodes (14): clearTestDB(), connectTestDB(), databaseNameFromUri(), disconnectTestDB(), mongoose, redactUri(), resolveTestDatabase(), bcrypt (+6 more)

### Community 66 - "Origin Middleware"
Cohesion: 0.22
Nodes (10): requireRole(), allowedOrigins(), checkOrigin(), requestOrigin(), UNSAFE_METHODS, validate(), express, { ipKeyGenerator } (+2 more)

### Community 67 - "enforcement.middleware.js"
Cohesion: 0.70
Nodes (4): enforceTenantAuth(), hasValidBusinessContext(), isEnabled(), requireRoleWhenEnforced()

### Community 68 - "AlertItemCard.tsx"
Cohesion: 0.17
Nodes (17): AlertItemCard(), ACTION_LABELS, CATEGORY_ICONS, CATEGORY_LABELS, CURRENCY_METRIC_KEYS, DATE_METRIC_KEYS, ENTITY_LABELS, METRIC_LABELS (+9 more)

### Community 69 - "Supplier Financials Test"
Cohesion: 0.33
Nodes (10): cookieHeader(), createProduct(), createPurchase(), createSupplier(), item(), loginAs(), purchasePayload(), randomSuffix() (+2 more)

### Community 70 - "products/page.tsx"
Cohesion: 0.31
Nodes (13): DetailItem(), Flag(), ProductDetailModal(), handleDelete(), ProductsPage(), ProductsPageContent(), load(), formatDate() (+5 more)

### Community 71 - "Receive Purchase Dialog"
Cohesion: 0.24
Nodes (8): initialValues(), itemKey(), ReceivedValues, ReceivePurchaseDialog(), handleSubmit(), receiveAll(), ReceivePurchaseDialogProps, PurchaseReceiveInput

### Community 72 - "OrderFormDialog.tsx"
Cohesion: 0.10
Nodes (25): canonicalSalePrice(), EditableItem, emptyItem(), OrderFormDialog(), addItem(), applyExactProductMatch(), handleSubmit(), productForItem() (+17 more)

### Community 73 - "apiFetch"
Cohesion: 0.15
Nodes (24): PurchasesPage(), save(), PurchasesView(), applyUpdatedPurchase(), handleAction(), handleDeleteConfirm(), handleExport(), handlePaymentConfirm() (+16 more)

### Community 75 - "Customer Financials Test"
Cohesion: 0.35
Nodes (9): cookieHeader(), createCustomer(), createProduct(), createSale(), customerPayload(), loginAs(), randomSuffix(), request (+1 more)

### Community 76 - "react"
Cohesion: 0.22
Nodes (11): PurchaseContextCard(), PurchasePreviewDialog(), PurchasePreviewDialogProps, PurchaseSummaryCard(), SupplierAutocomplete(), handleKeyDown(), selectSupplier(), SupplierAutocompleteProps (+3 more)

### Community 77 - "Inventory Api"
Cohesion: 0.20
Nodes (10): Adjust Stock Endpoint, Inventory API Contract, Movement Flavor Breakdown, Movement Deletion Contract, Stock Movement Ledger, Movement Party Name Snapshot, Compensating Stock Movement Reversal, Immutable Stock Movements (+2 more)

### Community 78 - "Implementation Progress"
Cohesion: 0.20
Nodes (9): Purchase Standalone Compensation, Centralized Financial Recalculation, Standalone Compensation Rollback, Opening Balance Immutability, Phase 1 Customer And Supplier Financial Records, roundMoney Helper, runWithSession Helper, Serialized Recomputation Queue (+1 more)

### Community 79 - "Agents Group"
Cohesion: 0.20
Nodes (8): Cloudinary Upload Requirements, Feature Based Architecture, Next.js Breaking Changes Notice, Frontend Agent Rules, API Service Layer Rules, State Management Priority, TypeScript Rules, Cloudinary Configuration

### Community 80 - "SupplierDetailSummary.tsx"
Cohesion: 0.47
Nodes (5): ProfileMetric(), SupplierDetailSummary(), SupplierDetailSummaryProps, SupplierFinancials, formatNumber()

### Community 81 - "next"
Cohesion: 0.15
Nodes (21): DashboardPage(), CriticalLowStock(), DashboardQuickActions(), DashboardView(), DataSourceStrip(), ICON, OperationalActivity(), TONE_CLASS (+13 more)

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
Cohesion: 0.07
Nodes (26): mongoose, productSchema, mongoose, stockMovementSchema, createCustomerRequest(), createProduct(), customerPayload(), randomSuffix() (+18 more)

### Community 87 - "Brand"
Cohesion: 0.22
Nodes (4): BrandSelect(), BrandSelectProps, BrandStatusDialogProps, Brand

### Community 91 - "Readme Group"
Cohesion: 0.25
Nodes (8): First Owner Bootstrap Contract, Auth Phase 8 Deferrals, Auth Foundation Phase 2, First Owner Bootstrap, Backend Phase 8 Deferrals, Backend Rollout Flags, Backend StockFlow API, Test Database Guard

### Community 92 - "SupplierPurchaseLedger.tsx"
Cohesion: 0.29
Nodes (6): PROFILE_BUTTON_SECONDARY, exportPurchases(), FILTERS, STATUS_TONES, StatusFilter, SupplierPurchaseLedgerProps

### Community 93 - "Templates Group"
Cohesion: 0.61
Nodes (7): APP_URL(), escapeHtml(), formatDate(), invitationEmail(), layout(), passwordChangedEmail(), passwordResetEmail()

### Community 94 - "Project Memory"
Cohesion: 0.25
Nodes (7): Products And Inventory Under app, Auth And Tenancy State, Verified Current State Snapshot, Known Bugs Issues And Risks, Business Models Overview, Stale Documentation Risk, StockFlow Tech Stack

### Community 95 - "Brands Api"
Cohesion: 0.29
Nodes (7): Brand DTO, Brands API Contract, Cross Business Brand Returns 404, Brands Enforce Tenant Auth, Brand Product Relationship, Brand Search And Pagination, Phase 6A Product And Inventory Enforcement

### Community 96 - "Implementation Progress"
Cohesion: 0.29
Nodes (6): Sale Order Endpoints, Sale Payment Stock Invariance, Conditional Atomic Payment Updates, Legacy Paid Balance Migration, Embedded Payment Record Schema, Phase 2 Internal Payment Accounting

### Community 97 - "SalesOverview.tsx"
Cohesion: 0.26
Nodes (10): formatCompactRs(), formatRs(), DashboardKpis(), Trend(), RecentOrders(), RecentOrdersProps, PERIODS, SalesOverview() (+2 more)

### Community 101 - "AppShell"
Cohesion: 0.19
Nodes (11): AppShell(), intelligenceMenu, mainMenu, NavGroup(), NavItem, roleLabel(), SidebarIcon(), sidebarIcons (+3 more)

### Community 102 - "Customers Api"
Cohesion: 0.33
Nodes (6): Customers API Contract, Customer Create Rules, Customer DTO, Customer Ledger Code, Customer Phone Normalization, Customer Update Preservation

### Community 103 - "SupplierDetailPage.tsx"
Cohesion: 0.15
Nodes (12): BADGE_TONES, METRIC_SURFACES, PROFILE_BUTTON_DANGER_ICON, PROFILE_BUTTON_ICON, PROFILE_BUTTON_PRIMARY, PROFILE_BUTTON_QUIET, PROFILE_NUMERIC, ProfileTabItem (+4 more)

### Community 105 - "CreatePurchaseView"
Cohesion: 0.20
Nodes (20): normalizeUnit(), CreatePurchasePage(), availableStock(), CreatePurchaseView(), addProductRow(), handleBarcodeScan(), handleProductSelect(), handlePurchaseDateChange() (+12 more)

### Community 107 - "EditOrderDialog.tsx"
Cohesion: 0.40
Nodes (3): EditOrderDialog(), EditOrderDialogProps, draftOrderFromSalesOrder()

### Community 108 - "proxy.ts"
Cohesion: 0.47
Nodes (5): config, hasAuthCookie(), isPublicPath(), proxy(), PUBLIC_PATHS

### Community 111 - "Suppliers Api"
Cohesion: 0.40
Nodes (5): Supplier Code Generator, Suppliers API Contract, Supplier DTO, Supplier Product ID Pruning, Supplier Update Preservation

### Community 112 - "lifecycle.js"
Cohesion: 0.40
Nodes (4): PURCHASE_FLOW, PURCHASE_STATUSES, SALE_FLOW, SALE_STATUSES

### Community 113 - "Project Memory"
Cohesion: 0.40
Nodes (5): Auth Phases 1 And 2, Invite Only Registration, JWT Refresh Session Lifecycle, Phase 8 Auth Deferrals, Auth And Tenant Rollout Flags

### Community 115 - "units.ts"
Cohesion: 0.23
Nodes (11): CANONICAL_PRICE_DECIMALS, convertPrice(), fromBasePieces(), PIECES_PER_UNIT, priceForUnit(), pricePerPiece(), roundCanonicalPrice(), roundMoney() (+3 more)

### Community 116 - "Implementation Progress"
Cohesion: 0.50
Nodes (4): Conditional Role Authorization, Lifecycle Transition Rules, Phase 4 Sales And Purchase Lifecycle Integrity, Tenant Fail Closed

### Community 117 - "SupplierDetailPage.tsx"
Cohesion: 0.18
Nodes (15): CustomerProfilePage(), SupplierProfilePage(), CustomerProfile(), ProfileEmptyState(), ProfileErrorState(), ProfileLoadingState(), ProfileMetaItem(), ProfileTabs() (+7 more)

### Community 118 - "alert-stream.test.js"
Cohesion: 0.08
Nodes (20): authFor(), frameOf(), fs, makeRequest(), makeResponse(), mongoose, openStream(), parseFrames() (+12 more)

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

### Community 127 - "CustomersView.tsx"
Cohesion: 0.15
Nodes (13): CustomerFilters(), CustomersFooter(), CustomersFooterProps, CustomersHeader(), CustomersHeaderProps, BALANCE_TABS, PAGE_SIZES, ROUTE_FILTER_OPTIONS (+5 more)

### Community 139 - "purchases/types.ts"
Cohesion: 0.12
Nodes (12): CreatePurchaseHeader(), CreatePurchaseHeaderProps, newPaymentKey(), RecordPurchasePaymentDialog(), RecordPurchasePaymentDialogProps, PAYMENT_METHODS, PURCHASE_FORM_STATUSES, CreatePurchasePayload (+4 more)

## Ambiguous Edges - Review These
- `Movement Deletion Contract` → `Compensating Stock Movement Reversal`  [AMBIGUOUS]
  backend/docs/inventory-api.md · relation: conceptually_related_to
- `Public Business API Decision` → `Brands Enforce Tenant Auth`  [AMBIGUOUS]
  PROJECT_MEMORY.md · relation: conceptually_related_to

## Knowledge Gaps
- **79 isolated node(s):** `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization`, `Customer Update Preservation`, `Supplier Code Generator` (+74 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 747 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `OrdersTable.tsx` to `auth.service.ts`, `CustomerProfile.tsx`, `purchases/utils.ts`, `SuppliersView`, `EditProductModal.tsx`, `purchases/types.ts`, `PurchasesView.tsx`, `Package Group`, `SalesOrdersView.tsx`, `apiFetch`, `suppliers/utils.ts`, `inventory/page.tsx`, `EditSupplierDialog.tsx`, `Brands View`, `products/types.ts`, `Brands Utilities`, `Brand Service`, `supplier.service.ts`, `AdjustStockPanel.tsx`, `alerts/index.ts`, `brands/types.ts`, `CustomerAutocompleteProps`, `BrandDetailDialog.tsx`, `customer.service.ts`, `BrandAutocomplete.tsx`, `customers/utils.ts`, `products/page.tsx`, `Receive Purchase Dialog`, `OrderFormDialog.tsx`, `apiFetch`, `react`, `next`, `Brand`, `SupplierPurchaseLedger.tsx`, `SalesOverview.tsx`, `AppShell`, `SupplierDetailPage.tsx`, `CreatePurchaseView`, `SupplierDetailPage.tsx`, `formatDate`, `suppliers/types.ts`, `RecordPaymentDialog.tsx`, `CustomersView.tsx`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **What connects `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization` to the rest of the system?**
  _79 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `auth.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `apiFetch()` connect `apiFetch` to `auth.service.ts`, `products/page.tsx`, `inventory.service.ts`, `EditProductModal.tsx`, `Brand Service`, `apiFetch`, `Sales Orders View`, `supplier.service.ts`, `EditProductModal`, `alerts/index.ts`, `customer.service.ts`, `inventory/page.tsx`, `subscribeAlertsStream`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `CustomerProfile.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14942528735632185 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Movement Deletion Contract` and `Compensating Stock Movement Reversal`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Public Business API Decision` and `Brands Enforce Tenant Auth`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._