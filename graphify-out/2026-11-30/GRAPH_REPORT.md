# Graph Report - inv_system  (2026-11-29)

## Corpus Check
- 310 files · ~191,295 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .example 1, .ico 1)

## Summary
- 2450 nodes · 6601 edges · 145 communities (117 shown, 28 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 261 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `59bb9fd5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- auth.service.ts
- CustomerProfile.tsx
- Purchase Controller
- createBusiness
- Sale Order Controller
- units.ts
- SuppliersView
- alert.service.js
- units.ts
- migrate-indexes.js
- Sales Orders View
- OrdersTable.tsx
- Product Controller
- PurchasesView.tsx
- Package Group
- sales-orders/types.ts
- dashboard/types.ts
- EditSupplierDialog.tsx
- supplier.controller.js
- Brand Controller
- suppliers/utils.ts
- financials.js
- AddSupplierForm.tsx
- inventory/page.tsx
- Supplier Detail Data
- Auth Controller
- customers/utils.ts
- Dashboard Utilities
- inventory.controller.js
- OpeningBalancePaymentSection.tsx
- Invite Service
- Auth Validator
- Pricing Contract Test
- Brands View
- products/types.ts
- customer.controller.js
- customers/types.ts
- create-owner.js
- Payment Integrity Test
- app.js
- rate-limit.middleware.js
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
- pricing-contract.test.js
- BrandAutocomplete.tsx
- useCustomerProfile
- CustomerProfile.tsx
- alerts/utils.ts
- migrate-auth-tenancy.js
- mongoose
- Origin Middleware
- enforcement.middleware.js
- AlertItemCard.tsx
- Supplier Financials Test
- purchases/utils.ts
- Receive Purchase Dialog
- OrderFormDialog.tsx
- apiFetch
- ProductAutocomplete.tsx
- Customer Financials Test
- react
- Inventory Api
- Implementation Progress
- Agents Group
- profile-ui.tsx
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
- PurchaseItemsTableProps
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
- sales-orders/utils.ts
- Implementation Progress
- SupplierDetailPage.tsx
- setup-dotenv.test.js
- stock-integrity.test.js
- AlertsView.tsx
- StockTable.tsx
- suppliers/types.ts
- RecordPaymentDialog.tsx
- scripts
- Window Group
- PurchasesToolbarProps
- CustomersFooterProps
- Globe Group
- Next Group
- Project Memory
- File Group
- Vercel Group
- Readme Group
- Project Memory
- CustomerFiltersProps
- CustomersHeaderProps
- DeleteCustomerDialogProps
- purchases/types.ts
- layout.tsx
- SupplierActionsMenuProps
- devDependencies
- PurchasesTableProps
- ref_path

## God Nodes (most connected - your core abstractions)
1. `react` - 78 edges
2. `apiFetch()` - 66 edges
3. `SalesOrdersView()` - 37 edges
4. `CreatePurchaseView()` - 37 edges
5. `mongoose` - 37 edges
6. `next` - 37 edges
7. `AppShell()` - 35 edges
8. `PurchasesView()` - 34 edges
9. `CustomersView()` - 31 edges
10. `CustomerProfile()` - 29 edges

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

## Communities (145 total, 28 thin omitted)

### Community 0 - "auth.service.ts"
Cohesion: 0.06
Nodes (42): ForgotPasswordPage(), metadata, LoginPage(), metadata, metadata, RegisterPage(), metadata, ResetPasswordPage() (+34 more)

### Community 1 - "CustomerProfile.tsx"
Cohesion: 0.17
Nodes (17): CustomerInvoices(), CustomerInvoicesProps, CustomerOrdersLedger(), CustomerOrdersLedgerProps, exportOrders(), FILTERS, PaymentFilter, CustomerPayments() (+9 more)

### Community 2 - "Purchase Controller"
Cohesion: 0.12
Nodes (47): applyStockReceipt(), basePurchasePrice(), buildPurchaseChanges(), clamp(), cleanString(), ConflictError, createPurchase(), createReceiptEntry() (+39 more)

### Community 3 - "createBusiness"
Cohesion: 0.12
Nodes (22): brandSchema, mongoose, cookieHeader(), loginAs(), request, seed(), request, cookieHeader() (+14 more)

### Community 4 - "Sale Order Controller"
Cohesion: 0.14
Nodes (41): applyStockAdjustments(), buildOrderChanges(), clamp(), cleanString(), ConflictError, createSaleOrder(), customerIdOf(), deleteSaleOrder() (+33 more)

### Community 5 - "units.ts"
Cohesion: 0.12
Nodes (20): CANONICAL_PRICE_DECIMALS, convertPrice(), formatStockWithPieces(), fromBasePieces(), PIECES_PER_UNIT, pricePerPiece(), roundCanonicalPrice(), unitLabel() (+12 more)

### Community 6 - "SuppliersView"
Cohesion: 0.13
Nodes (13): SuppliersPage(), SuppliersView(), applySupplierList(), confirmSupplierDelete(), handleExport(), handleSupplierSaved(), load(), downloadCsv() (+5 more)

### Community 7 - "alert.service.js"
Cohesion: 0.08
Nodes (39): alertQuerySchema, listAlertsHandler(), { z }, express, router, compareAlerts(), dedupeKey(), listAlerts() (+31 more)

### Community 8 - "units.ts"
Cohesion: 0.07
Nodes (54): apiFetch(), isAuthEndpoint(), isBrowser(), isPublicAuthPath(), redirectToExpiredSession(), refreshSession(), parseMoneyInput(), AddProductForm() (+46 more)

### Community 9 - "migrate-indexes.js"
Cohesion: 0.26
Nodes (14): ALERT_INDEXES, databaseNameFromUri(), findCompoundUniqueIndex(), findOldGlobalUniqueIndex(), getIndexes(), main(), mongoose, parseArgs() (+6 more)

### Community 10 - "Sales Orders View"
Cohesion: 0.14
Nodes (22): SalesOrdersPage(), SalesFilters(), SalesOrdersHeader(), SalesOrdersHeaderProps, SalesOrdersView(), handleCancelConfirm(), handleCreateOrder(), handleDeleteOrder() (+14 more)

### Community 11 - "OrdersTable.tsx"
Cohesion: 0.10
Nodes (13): CancelOrderDialog(), CancelOrderDialogProps, DeleteOrderDialog(), DeleteOrderDialogProps, OrderActionsMenu(), itemLabel(), OrdersTable(), OrdersTableProps (+5 more)

### Community 12 - "Product Controller"
Cohesion: 0.13
Nodes (31): ensureCloudinaryConfigured(), getCloudinaryConfig(), buildProductMovement(), canonicalPriceFromBody(), ConflictError, createProduct(), deleteProduct(), destroyCloudinaryImage() (+23 more)

### Community 13 - "PurchasesView.tsx"
Cohesion: 0.10
Nodes (22): DeletePurchaseDialog(), DeletePurchaseDialogProps, ACTIONS, PurchaseActionsMenu(), PurchaseActionsMenuProps, PurchasesFooter(), PurchasesFooterProps, PurchasesSummary() (+14 more)

### Community 14 - "Package Group"
Cohesion: 0.08
Nodes (31): eslintConfig, dependencies, next@16.4.6, react@19.3.0, react-dom@19.3.0, devDependencies, eslint@^9, eslint-config-next@16.4.6 (+23 more)

### Community 15 - "sales-orders/types.ts"
Cohesion: 0.17
Nodes (22): STATUS_TABS, DATE_OPTIONS, HUB_OPTIONS, ORDER_STATUS_OPTIONS, PAYMENT_OPTIONS, PAYMENT_STATUS_OPTIONS, formatOrderTime(), pad() (+14 more)

### Community 16 - "dashboard/types.ts"
Cohesion: 0.22
Nodes (16): useDashboard(), load(), fetchDashboardSnapshot(), PERIODS, ActivityItem, ActivityKind, ActivityTone, DashboardKpis (+8 more)

### Community 17 - "EditSupplierDialog.tsx"
Cohesion: 0.15
Nodes (10): EditSupplierDialog(), handleOpeningBalancePayment(), handleSubmit(), EditSupplierDialogProps, Field(), SelectShell(), toInput(), ProductMultiSelect() (+2 more)

### Community 18 - "supplier.controller.js"
Cohesion: 0.16
Nodes (27): buildSupplierChanges(), cleanString(), createSupplier(), deleteSupplier(), findOwnedSupplier(), generateSupplierCode(), getNextSupplierCode(), getSupplierByCode() (+19 more)

### Community 19 - "Brand Controller"
Cohesion: 0.21
Nodes (24): cleanString(), ConflictError, createBrand(), escapeRegex(), findOwnedBrand(), getBrandById(), handleControllerError(), isTenantEnforced() (+16 more)

### Community 20 - "suppliers/utils.ts"
Cohesion: 0.13
Nodes (13): DeleteSupplierDialog(), DeleteSupplierDialogProps, SupplierActionsMenu(), SupplierKpis(), SupplierKpisProps, PAGE_SIZES, SuppliersFooter(), SuppliersFooterProps (+5 more)

### Community 21 - "financials.js"
Cohesion: 0.16
Nodes (27): cleanString(), OpeningBalancePaymentConflictError, OpeningBalancePaymentNotFoundError, OpeningBalancePaymentValidationError, recordOpeningBalancePayment(), scopedFilter(), buildLegacyBalancePayment(), buildPaymentLabel() (+19 more)

### Community 22 - "AddSupplierForm.tsx"
Cohesion: 0.24
Nodes (8): AddSupplierPage(), AddSupplierForm(), handleSubmit(), loadCode(), resetForm(), save(), Field(), SectionCard()

### Community 23 - "inventory/page.tsx"
Cohesion: 0.11
Nodes (27): InventoryEmptyState(), InventoryEmptyStateProps, InventoryKpis(), InventoryKpisProps, MovementsLedger(), StockTable(), InventoryPage(), handleAdjusted() (+19 more)

### Community 24 - "Supplier Detail Data"
Cohesion: 0.12
Nodes (24): DOT_CLASSES, SupplierActivityTimelineProps, MasterProfileRow, Purchase, PurchaseDelivery, PurchaseLine, PurchaseStatus, SupplierFinancials (+16 more)

### Community 25 - "Auth Controller"
Cohesion: 0.21
Nodes (17): authenticate(), getAccessToken(), createSession(), findActiveSessionBySid(), mongoose, rawId(), revokeSessionByRefreshToken(), rotateSession() (+9 more)

### Community 26 - "customers/utils.ts"
Cohesion: 0.11
Nodes (21): CustomerActionsMenu(), CustomerKpis(), CustomerKpisProps, CustomersFooter(), CustomersHeader(), CustomersTable(), OutstandingCell(), CustomersView() (+13 more)

### Community 27 - "Dashboard Utilities"
Cohesion: 0.16
Nodes (25): formatRs(), PERIODS, SalesOverview(), SalesOverviewProps, ActivitySeed, addDays(), chartGeometry(), collectLowStockRows() (+17 more)

### Community 28 - "inventory.controller.js"
Cohesion: 0.16
Nodes (21): adjustStock(), cleanString(), ConflictError, deleteStockMovement(), findOwnedMovement(), getMovements(), handleControllerError(), isTenantEnforced() (+13 more)

### Community 29 - "OpeningBalancePaymentSection.tsx"
Cohesion: 0.21
Nodes (10): OPENING_BALANCE_PAYMENT_METHODS, formatDate(), formatRs(), newPaymentKey(), OpeningBalancePaymentSection(), handleSubmit(), OpeningBalancePaymentSectionProps, OpeningBalancePaymentInput (+2 more)

### Community 30 - "Invite Service"
Cohesion: 0.17
Nodes (19): acceptInvite(), bcrypt, businessIdFor(), createInvite(), listInvites(), revokeInvite(), validateInvite(), normalizeEmail() (+11 more)

### Community 31 - "Auth Validator"
Cohesion: 0.14
Nodes (22): bcrypt, clearAuthCookies(), cookieOptions(), DUMMY_PASSWORD_HASH, login(), logout(), me(), refresh() (+14 more)

### Community 32 - "Pricing Contract Test"
Cohesion: 0.10
Nodes (20): mongoose, paymentRecordSchema, paymentRecordsField, mongoose, purchaseItemSchema, purchaseReceiptSchema, purchaseSchema, mongoose (+12 more)

### Community 33 - "Brands View"
Cohesion: 0.11
Nodes (10): BrandsPage(), BrandFilters(), BrandsHeader(), BrandsHeaderProps, BrandStatusDialog(), BrandsView(), confirmStatus(), FormState (+2 more)

### Community 34 - "products/types.ts"
Cohesion: 0.21
Nodes (11): fetchInventoryProducts(), Product, usePurchaseLookups(), loadProducts(), loadSuppliers(), useProductLookup(), load(), DropdownPosition (+3 more)

### Community 35 - "customer.controller.js"
Cohesion: 0.14
Nodes (30): buildCustomerChanges(), CITIES, cleanString(), createCustomer(), CUSTOMER_TYPES, customerResponse(), deleteCustomer(), financialBusinessId() (+22 more)

### Community 36 - "customers/types.ts"
Cohesion: 0.16
Nodes (26): EMPTY_FORM, CustomerFilters(), EditCustomerDialogProps, BALANCE_TABS, CITY_OPTIONS, CUSTOMER_TYPE_OPTIONS, ROUTE_FILTER_OPTIONS, ROUTE_OPTIONS (+18 more)

### Community 37 - "create-owner.js"
Cohesion: 0.10
Nodes (26): bcrypt, main(), mongoose, normalizeEmail(), parseArgs(), path, runCreateOwner(), slugify() (+18 more)

### Community 38 - "Payment Integrity Test"
Cohesion: 0.18
Nodes (15): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), customerPayload(), loginAs() (+7 more)

### Community 39 - "app.js"
Cohesion: 0.11
Nodes (13): allowedOrigins, app, cookieParser, cors, express, helmet, isPlaceholder(), REQUIRED_SECRETS (+5 more)

### Community 40 - "rate-limit.middleware.js"
Cohesion: 0.28
Nodes (8): clientIp(), createLimiter(), forgotPasswordLimiter, inviteValidateLimiter, loginLimiter, optionsFor(), { rateLimit, ipKeyGenerator }, refreshLimiter

### Community 41 - "Brands Utilities"
Cohesion: 0.19
Nodes (15): BrandFormDialog(), submit(), BrandFormDialogProps, BRAND_DESCRIPTION_MAX_LENGTH, BRAND_NAME_MAX_LENGTH, CreateBrandInput, asBoolean(), asNumber() (+7 more)

### Community 42 - "Brand Service"
Cohesion: 0.22
Nodes (18): useBrands(), load(), UseBrandsOptions, assertOk(), BrandQueryOptions, BrandSearchResult, createBrand(), extractBrand() (+10 more)

### Community 43 - "supplier.service.ts"
Cohesion: 0.41
Nodes (13): assertOk(), createSupplier(), deleteSupplier(), fetchNextSupplierCode(), fetchSupplier(), fetchSuppliers(), formatDate(), readJson() (+5 more)

### Community 44 - "Tsconfig Group"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 45 - "Units Group"
Cohesion: 0.21
Nodes (20): orderedBaseQuantityOf(), receivedBaseQuantityOf(), receivingProgress(), assertPositiveQuantity(), CANONICAL_UNITS, cleanString(), convertPrice(), formatStock() (+12 more)

### Community 46 - "financials.js"
Cohesion: 0.21
Nodes (21): evaluateCustomerCreditLimit(), nonNegativeMoney(), aggregateCustomerFinancials(), aggregateSupplierFinancials(), deriveCustomerFinancialSummary(), deriveSupplierFinancialSummary(), mongoose, nonNegativeMoney() (+13 more)

### Community 47 - "Password Reset Service"
Cohesion: 0.23
Nodes (14): bcrypt, forgotPassword(), resetPassword(), isConfigured(), { Resend }, resendClient(), sendEmail(), consumePasswordResetToken() (+6 more)

### Community 48 - "AdjustStockPanel.tsx"
Cohesion: 0.08
Nodes (29): AdjustStockPanel(), changeDirection(), changeQuantity(), changeUnit(), clampQuantity(), handleSubmit(), stepQuantity(), AdjustStockPanelProps (+21 more)

### Community 49 - "alerts/index.ts"
Cohesion: 0.22
Nodes (13): AlertsContext, AlertsContextValue, assertOk(), fetchAlerts(), JsonObject, numberOr(), readJson(), AlertCategory (+5 more)

### Community 50 - "brands/types.ts"
Cohesion: 0.18
Nodes (8): BrandFiltersProps, BrandsFooter(), BrandsFooterProps, PAGE_SIZES, SORT_OPTIONS, STATUS_FILTER_OPTIONS, BrandSort, BrandStatusFilter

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
Cohesion: 0.22
Nodes (10): cookieHeader(), createApiProduct(), createApiSupplier(), loginAs(), purchasePayload(), randomSuffix(), request, seedAuth() (+2 more)

### Community 55 - "customer.service.ts"
Cohesion: 0.13
Nodes (25): AddCustomerForm(), handleSubmit(), loadCode(), resetForm(), Field(), SectionCard(), SelectShell(), handleDeleteCustomer() (+17 more)

### Community 56 - "Auth Api"
Cohesion: 0.14
Nodes (14): Auth API Contract, Auth Identity Model, Invite Role Rules, Auth OpenAPI Contract, Origin And Referer Check, Password Reset Flow, Auth Phase 3 Endpoints, Auth Rate Limits (+6 more)

### Community 57 - "backend/package.json"
Cohesion: 0.10
Nodes (27): dependencies, bcryptjs@^2.4.3, cloudinary@^2.5.1, cookie-parser@^1.4.7, cors@^2.8.5, express@^4.21.2, express-rate-limit@^8.7.5, helmet@^8.3.0 (+19 more)

### Community 58 - "User Controller"
Cohesion: 0.50
Nodes (7): businessIdFor(), canManage(), changeRole(), deactivateUser(), listUsers(), revokeAllSessionsForUser(), toUserDto()

### Community 59 - "pricing-contract.test.js"
Cohesion: 0.26
Nodes (9): customerSchema, mongoose, createCustomerRequest(), createProduct(), customerPayload(), randomSuffix(), request, customerSeed() (+1 more)

### Community 60 - "BrandAutocomplete.tsx"
Cohesion: 0.19
Nodes (9): BrandAutocomplete(), handleKeyDown(), selectBrand(), BrandAutocompleteProps, DropdownPosition, BRAND_SEARCH_LIMIT, dedupeBrands(), useBrandSearch() (+1 more)

### Community 61 - "useCustomerProfile"
Cohesion: 0.36
Nodes (8): useCustomerProfile(), load(), fetchCustomer(), applyCustomerOrderMetrics(), customerMatchesOrder(), findCustomerForOrder(), phoneDigits(), handleOpenCustomer()

### Community 62 - "CustomerProfile.tsx"
Cohesion: 0.22
Nodes (13): CustomerAccountDossier(), CustomerAccountDossierProps, DetailRow(), TONE_CLASSES, CustomerNotes(), CustomerNotesProps, TONE_CLASSES, buildCustomerActivity() (+5 more)

### Community 63 - "alerts/utils.ts"
Cohesion: 0.14
Nodes (21): PERCENT_METRIC_KEYS, AlertMetric, CATEGORY_METRIC_PRIORITY, CATEGORY_VALUES, ENTITY_VALUES, formatCurrency(), formatMetricNumber(), formatMetricValue() (+13 more)

### Community 64 - "migrate-auth-tenancy.js"
Cohesion: 0.27
Nodes (12): applyBackfill(), collectCounts(), databaseNameFromUri(), main(), missingBusinessIdFilter(), mongoose, parseArgs(), path (+4 more)

### Community 65 - "mongoose"
Cohesion: 0.15
Nodes (17): clearTestDB(), connectTestDB(), databaseNameFromUri(), disconnectTestDB(), mongoose, redactUri(), resolveTestDatabase(), bcrypt (+9 more)

### Community 66 - "Origin Middleware"
Cohesion: 0.22
Nodes (10): requireRole(), allowedOrigins(), checkOrigin(), requestOrigin(), UNSAFE_METHODS, validate(), express, { ipKeyGenerator } (+2 more)

### Community 67 - "enforcement.middleware.js"
Cohesion: 0.70
Nodes (4): enforceTenantAuth(), hasValidBusinessContext(), isEnabled(), requireRoleWhenEnforced()

### Community 68 - "AlertItemCard.tsx"
Cohesion: 0.18
Nodes (16): AlertItemCard(), ACTION_LABELS, CATEGORY_ICONS, CATEGORY_LABELS, CURRENCY_METRIC_KEYS, DATE_METRIC_KEYS, ENTITY_LABELS, METRIC_LABELS (+8 more)

### Community 69 - "Supplier Financials Test"
Cohesion: 0.33
Nodes (10): cookieHeader(), createProduct(), createPurchase(), createSupplier(), item(), loginAs(), purchasePayload(), randomSuffix() (+2 more)

### Community 70 - "purchases/utils.ts"
Cohesion: 0.29
Nodes (12): handlePurchaseDateChange(), addDays(), calculateLineTotal(), calculatePurchaseTotals(), effectiveLineUnitPrice(), hubKeyFromString(), lineSubtotal(), matchesDateRange() (+4 more)

### Community 71 - "Receive Purchase Dialog"
Cohesion: 0.24
Nodes (8): initialValues(), itemKey(), ReceivedValues, ReceivePurchaseDialog(), handleSubmit(), receiveAll(), ReceivePurchaseDialogProps, PurchaseReceiveInput

### Community 72 - "OrderFormDialog.tsx"
Cohesion: 0.12
Nodes (22): normalizeUnit(), priceForUnit(), roundMoney(), CustomerAutocomplete(), handleKeyDown(), selectCustomer(), NewOrderDialog(), NewOrderDialogProps (+14 more)

### Community 73 - "apiFetch"
Cohesion: 0.18
Nodes (23): save(), PurchasesView(), applyUpdatedPurchase(), handleAction(), handleDeleteConfirm(), handleExport(), handlePaymentConfirm(), handleReceiveConfirm() (+15 more)

### Community 74 - "ProductAutocomplete.tsx"
Cohesion: 0.22
Nodes (6): DropdownPosition, formatPrice(), ProductAutocomplete(), handleKeyDown(), selectProduct(), ProductAutocompleteProps

### Community 75 - "Customer Financials Test"
Cohesion: 0.35
Nodes (9): cookieHeader(), createCustomer(), createProduct(), createSale(), customerPayload(), loginAs(), randomSuffix(), request (+1 more)

### Community 76 - "react"
Cohesion: 0.16
Nodes (17): DateTextInput(), commit(), DateTextInputProps, PurchaseContextCard(), PurchasePreviewDialog(), PurchasePreviewDialogProps, PurchaseSummaryCard(), SupplierAutocomplete() (+9 more)

### Community 77 - "Inventory Api"
Cohesion: 0.20
Nodes (10): Adjust Stock Endpoint, Inventory API Contract, Movement Flavor Breakdown, Movement Deletion Contract, Stock Movement Ledger, Movement Party Name Snapshot, Compensating Stock Movement Reversal, Immutable Stock Movements (+2 more)

### Community 78 - "Implementation Progress"
Cohesion: 0.20
Nodes (9): Purchase Standalone Compensation, Centralized Financial Recalculation, Standalone Compensation Rollback, Opening Balance Immutability, Phase 1 Customer And Supplier Financial Records, roundMoney Helper, runWithSession Helper, Serialized Recomputation Queue (+1 more)

### Community 79 - "Agents Group"
Cohesion: 0.20
Nodes (8): Cloudinary Upload Requirements, Feature Based Architecture, Next.js Breaking Changes Notice, Frontend Agent Rules, API Service Layer Rules, State Management Priority, TypeScript Rules, Cloudinary Configuration

### Community 80 - "profile-ui.tsx"
Cohesion: 0.27
Nodes (10): CustomerProfileSummary(), CustomerProfileSummaryProps, getCustomerFinancials(), paymentTermsLabel(), PROFILE_CARD, PROFILE_METRIC_GRID, ProfileMetric(), SupplierDetailSummary() (+2 more)

### Community 81 - "next"
Cohesion: 0.18
Nodes (13): DashboardPage(), CriticalLowStock(), DashboardQuickActions(), DashboardView(), DataSourceStrip(), ICON, OperationalActivity(), TONE_CLASS (+5 more)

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
Cohesion: 0.13
Nodes (13): mongoose, productSchema, mongoose, stockMovementSchema, cookieHeader(), createProductAs(), loginAs(), mongoose (+5 more)

### Community 87 - "Brand"
Cohesion: 0.22
Nodes (4): BrandSelect(), BrandSelectProps, BrandStatusDialogProps, Brand

### Community 91 - "Readme Group"
Cohesion: 0.25
Nodes (8): First Owner Bootstrap Contract, Auth Phase 8 Deferrals, Auth Foundation Phase 2, First Owner Bootstrap, Backend Phase 8 Deferrals, Backend Rollout Flags, Backend StockFlow API, Test Database Guard

### Community 92 - "SupplierPurchaseLedger.tsx"
Cohesion: 0.29
Nodes (9): priceBasisLabel(), PROFILE_BUTTON_SECONDARY, exportPurchases(), FILTERS, PurchaseRow(), STATUS_TONES, StatusFilter, SupplierPurchaseLedger() (+1 more)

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

### Community 101 - "AppShell"
Cohesion: 0.18
Nodes (13): AppShell(), intelligenceMenu, mainMenu, NavGroup(), NavItem, roleLabel(), SidebarIcon(), sidebarIcons (+5 more)

### Community 102 - "Customers Api"
Cohesion: 0.33
Nodes (6): Customers API Contract, Customer Create Rules, Customer DTO, Customer Ledger Code, Customer Phone Normalization, Customer Update Preservation

### Community 103 - "SupplierDetailPage.tsx"
Cohesion: 0.17
Nodes (14): BADGE_TONES, METRIC_SURFACES, PROFILE_BUTTON_PRIMARY, PROFILE_BUTTON_QUIET, PROFILE_NUMERIC, PROFILE_SUBHEADER, ProfileTabItem, ProfileTone (+6 more)

### Community 105 - "CreatePurchaseView"
Cohesion: 0.30
Nodes (15): availableStock(), CreatePurchaseView(), addProductRow(), handleBarcodeScan(), handleProductSelect(), handleRemoveItem(), handleSupplierQueryChange(), handleSupplierSelect() (+7 more)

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

### Community 115 - "sales-orders/utils.ts"
Cohesion: 0.18
Nodes (11): SalesKpis(), SalesKpisProps, handleExport(), downloadCsv(), escapeCsv(), filterOrders(), getSalesKpis(), OrderFilters (+3 more)

### Community 116 - "Implementation Progress"
Cohesion: 0.50
Nodes (4): Conditional Role Authorization, Lifecycle Transition Rules, Phase 4 Sales And Purchase Lifecycle Integrity, Tenant Fail Closed

### Community 117 - "SupplierDetailPage.tsx"
Cohesion: 0.15
Nodes (15): CustomerProfilePage(), SupplierProfilePage(), CustomerProfile(), handleCreateSale(), handleRecordPayment(), CustomerProfileProps, ProfileTab, TABS (+7 more)

### Community 118 - "setup-dotenv.test.js"
Cohesion: 0.17
Nodes (9): dotenv@^16.6.1, backendDir, dotenv, envPath, { execFileSync }, fs, path, setupPath (+1 more)

### Community 119 - "stock-integrity.test.js"
Cohesion: 0.25
Nodes (7): moveCount(), movementsFor(), productApiPayload(), randomSku(), request, seedProduct(), seedSupplier()

### Community 120 - "AlertsView.tsx"
Cohesion: 0.38
Nodes (7): NotificationsPage(), AlertsHeader(), AlertsList(), AlertsView(), useAlerts(), formatAlertCount(), formatAlertTime()

### Community 121 - "StockTable.tsx"
Cohesion: 0.20
Nodes (8): SEVERITY_ORDER, SortKey, STATUS_BADGE_CLASS, STATUS_BAR_CLASS, STATUS_ROW_CLASS, STATUS_VALUE_CLASS, StockTableProps, STOCK_STATUS_META

### Community 122 - "suppliers/types.ts"
Cohesion: 0.16
Nodes (25): EMPTY_FORM, FieldProps, PAYABLE_TABS, SupplierFilters(), EMPTY_SUMMARY, GRACE_DAY_OPTIONS, HUB_OPTIONS, PAYMENT_TERM_OPTIONS (+17 more)

### Community 123 - "RecordPaymentDialog.tsx"
Cohesion: 0.29
Nodes (4): newPaymentKey(), RecordPaymentDialog(), RecordPaymentDialogProps, PAYMENT_METHODS

### Community 124 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, create-owner, dev, migrate:auth-tenancy, migrate:indexes, start, test, test:watch

### Community 125 - "Window Group"
Cohesion: 1.00
Nodes (3): Three window-control dots depicted in the icon, Window Icon SVG (16x16 gray line-art), Window frame glyph depicted in the icon

### Community 139 - "purchases/types.ts"
Cohesion: 0.09
Nodes (18): CreatePurchaseHeader(), CreatePurchaseHeaderProps, PurchaseReceiptsDialog(), PurchaseReceiptsDialogProps, newPaymentKey(), RecordPurchasePaymentDialog(), RecordPurchasePaymentDialogProps, PAYMENT_METHODS (+10 more)

### Community 140 - "layout.tsx"
Cohesion: 0.29
Nodes (6): inter, jetbrainsMono, metadata, RootLayout(), AlertsProvider(), load()

### Community 142 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, jest@^30.5.2, nodemon@^3.1.9, supertest@^7.3.2, jest, nodemon

## Ambiguous Edges - Review These
- `Movement Deletion Contract` → `Compensating Stock Movement Reversal`  [AMBIGUOUS]
  backend/docs/inventory-api.md · relation: conceptually_related_to
- `Public Business API Decision` → `Brands Enforce Tenant Auth`  [AMBIGUOUS]
  PROJECT_MEMORY.md · relation: conceptually_related_to

## Knowledge Gaps
- **79 isolated node(s):** `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization`, `Customer Update Preservation`, `Supplier Code Generator` (+74 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 729 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **28 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `auth.service.ts`, `CustomerProfile.tsx`, `units.ts`, `units.ts`, `Sales Orders View`, `purchases/types.ts`, `OrdersTable.tsx`, `PurchasesView.tsx`, `Package Group`, `sales-orders/types.ts`, `dashboard/types.ts`, `EditSupplierDialog.tsx`, `suppliers/utils.ts`, `inventory/page.tsx`, `customers/utils.ts`, `Dashboard Utilities`, `OpeningBalancePaymentSection.tsx`, `Brands View`, `products/types.ts`, `customers/types.ts`, `Brands Utilities`, `Brand Service`, `AdjustStockPanel.tsx`, `alerts/index.ts`, `brands/types.ts`, `CustomerAutocompleteProps`, `BrandDetailDialog.tsx`, `BrandAutocomplete.tsx`, `useCustomerProfile`, `Receive Purchase Dialog`, `OrderFormDialog.tsx`, `ProductAutocomplete.tsx`, `Brand`, `SupplierPurchaseLedger.tsx`, `AppShell`, `SupplierDetailPage.tsx`, `SupplierDetailPage.tsx`, `StockTable.tsx`, `suppliers/types.ts`, `RecordPaymentDialog.tsx`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **What connects `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization` to the rest of the system?**
  _79 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `auth.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06448412698412699 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `auth.service.ts`, `AlertItemCard.tsx`, `AppShell`, `customers/types.ts`, `suppliers/types.ts`, `units.ts`, `SupplierDetailPage.tsx`, `Sales Orders View`, `layout.tsx`, `react`, `PurchasesView.tsx`, `Package Group`, `proxy.ts`, `SupplierDetailPage.tsx`, `Brand`, `customers/utils.ts`, `BrandAutocomplete.tsx`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `Purchase Controller` be split into smaller, more focused modules?**
  _Cohesion score 0.11654135338345864 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Movement Deletion Contract` and `Compensating Stock Movement Reversal`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Public Business API Decision` and `Brands Enforce Tenant Auth`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._