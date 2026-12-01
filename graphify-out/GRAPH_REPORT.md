# Graph Report - inv_system  (2026-12-01)

## Corpus Check
- 315 files · ~196,980 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .example 1, .ico 1)

## Summary
- 2361 nodes · 6698 edges · 113 communities (102 shown, 11 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 275 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f9ff5cce`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- auth.service.ts
- CustomerOrdersLedger.tsx
- Purchase Controller
- app.js
- Sale Order Controller
- formatStockWithPieces
- react
- alert.service.js
- units.ts
- migrate-indexes.js
- Sales Orders View
- OrdersTable.tsx
- Product Controller
- PurchasesView.tsx
- Package Group
- SalesOrdersView.tsx
- auth.routes.js
- financials.js
- customer.controller.js
- Brand Controller
- SuppliersView.tsx
- financials.js
- supplier.service.ts
- inventory/page.tsx
- Supplier Detail Data
- session.service.js
- CustomersView.tsx
- Dashboard Utilities
- mongoose
- EditCustomerDialog.tsx
- Invite Service
- CustomerProfile.tsx
- profile.ts
- brands/index.ts
- data.ts
- alert-engine.test.js
- customers/types.ts
- auth.js
- Payment Integrity Test
- alert-events.service.js
- SaleOrder.js
- SuppliersView
- inventory/utils.ts
- middlewares.test.js
- Tsconfig Group
- Units Group
- ReceivePurchaseDialog.tsx
- Password Reset Service
- backend/package.json
- alerts/index.ts
- SupplierDetailPage.tsx
- opening-balance-payments.test.js
- CustomerAutocompleteProps
- AddSupplierForm
- Lifecycle Integrity Test
- customer.service.ts
- Auth Api
- dependencies
- stock-integrity.test.js
- formatRs
- useCustomerProfile.ts
- customers/utils.ts
- phase6b-tenant.test.js
- alerts/utils.ts
- auth.middleware.js
- setup-dotenv.test.js
- app.js
- gemini.service.js
- cors
- Supplier Financials Test
- SalesOrdersView.tsx
- resend
- OrderFormDialog.tsx
- apiFetch
- proxy.ts
- Customer Financials Test
- Inventory Api
- Implementation Progress
- Agents Group
- dashboard/types.ts
- Skill Group
- Sales Orders Api
- Purchases Api
- Tenancy Group
- suppliers/types.ts
- Readme Group
- SupplierPurchaseLedger.tsx
- scripts
- Project Memory
- Brands Api
- Implementation Progress
- AppShell
- Customers Api
- lifecycle.js
- CreatePurchaseView
- Suppliers Api
- Project Memory
- Agents Group
- Implementation Progress
- alert-stream.test.js
- AlertsView.tsx
- subscribeAlertsStream
- RecordPaymentDialog.tsx
- Window Group
- Globe Group
- Next Group
- Project Memory
- File Group
- Vercel Group
- Readme Group
- Project Memory
- CreatePurchaseView.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 79 edges
2. `apiFetch()` - 68 edges
3. `mongoose` - 38 edges
4. `AppShell()` - 37 edges
5. `CreatePurchaseView()` - 37 edges
6. `SalesOrdersView()` - 37 edges
7. `next` - 37 edges
8. `publishAlertsChanged()` - 36 edges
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
- `handleSubmit()` --indirect_call--> `status()`  [INFERRED]
  frontend/features/sales-orders/components/OrderFormDialog.tsx → backend/test/alert-engine.test.js

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Window icon visual elements** — frontend_public_window_icon, frontend_public_window_window_frame, frontend_public_window_control_dots [EXTRACTED 1.00]
- **Auth And Tenancy Rollout Stack** — backend_docs_auth_api_contract, backend_docs_tenancy_foundation, backend_readme_rollout_flags, backend_docs_brands_api_enforce_tenant_auth, implementation_progress_tenant_fail_closed [INFERRED 0.85]
- **Integrity Phase Progression** — implementation_progress_phase1_financial_records, implementation_progress_phase2_payment_accounting, implementation_progress_phase3_stock_integrity, implementation_progress_phase4_lifecycle_integrity [INFERRED 0.85]
- **Payment Integrity Mechanisms** — implementation_progress_payment_record_schema, implementation_progress_idempotency_key, implementation_progress_conditional_atomic_updates, implementation_progress_opening_balance_immutability [INFERRED 0.85]

## Communities (113 total, 11 thin omitted)

### Community 0 - "auth.service.ts"
Cohesion: 0.06
Nodes (46): ForgotPasswordPage(), metadata, inter, jetbrainsMono, metadata, RootLayout(), LoginPage(), metadata (+38 more)

### Community 1 - "CustomerOrdersLedger.tsx"
Cohesion: 0.20
Nodes (18): CustomerInvoices(), CustomerInvoicesProps, CustomerOrdersLedger(), CustomerOrdersLedgerProps, exportOrders(), FILTERS, PaymentFilter, CustomerPayments() (+10 more)

### Community 2 - "Purchase Controller"
Cohesion: 0.13
Nodes (47): applyStockReceipt(), basePurchasePrice(), buildPurchaseChanges(), clamp(), cleanString(), ConflictError, createPurchase(), createReceiptEntry() (+39 more)

### Community 3 - "app.js"
Cohesion: 0.08
Nodes (42): app, mongoose, refreshSessionSchema, cookieHeader(), loginAs(), request, seed(), request (+34 more)

### Community 4 - "Sale Order Controller"
Cohesion: 0.15
Nodes (40): applyStockAdjustments(), buildOrderChanges(), clamp(), cleanString(), ConflictError, createSaleOrder(), customerIdOf(), deleteSaleOrder() (+32 more)

### Community 5 - "formatStockWithPieces"
Cohesion: 0.10
Nodes (37): formatStockWithPieces(), toBasePieces(), DateTextInput(), commit(), DateTextInputProps, ProductPicker(), handleKeyDown(), selectProduct() (+29 more)

### Community 6 - "react"
Cohesion: 0.10
Nodes (33): AdjustStockPanelProps, Direction, AdjustStockPayload, AdjustStockResult, DeleteStockMovementResult, parseMoneyInput(), DetailItem(), Flag() (+25 more)

### Community 7 - "alert.service.js"
Cohesion: 0.14
Nodes (26): alertQuerySchema, { z }, compareAlerts(), dedupeKey(), listAlerts(), matchesFilters(), ALERT_DEFINITIONS, ALERT_TYPES (+18 more)

### Community 8 - "units.ts"
Cohesion: 0.08
Nodes (46): CANONICAL_PRICE_DECIMALS, convertPrice(), fromBasePieces(), normalizeUnit(), PIECES_PER_UNIT, priceForUnit(), pricePerPiece(), roundCanonicalPrice() (+38 more)

### Community 9 - "migrate-indexes.js"
Cohesion: 0.20
Nodes (16): ALERT_INDEXES, databaseNameFromUri(), findCompoundUniqueIndex(), findOldGlobalUniqueIndex(), getIndexes(), main(), mongoose, parseArgs() (+8 more)

### Community 10 - "Sales Orders View"
Cohesion: 0.15
Nodes (21): SalesOrdersPage(), handleCreateSale(), handleRecordPayment(), SalesOrdersView(), handleCancelConfirm(), handleCreateOrder(), handleDeleteOrder(), handleRecordPayment() (+13 more)

### Community 11 - "OrdersTable.tsx"
Cohesion: 0.15
Nodes (13): RecentOrders(), RecentOrdersProps, CancelOrderDialog(), CancelOrderDialogProps, DeleteOrderDialog(), DeleteOrderDialogProps, OrderActionsMenu(), itemLabel() (+5 more)

### Community 12 - "Product Controller"
Cohesion: 0.13
Nodes (31): ensureCloudinaryConfigured(), getCloudinaryConfig(), buildProductMovement(), canonicalPriceFromBody(), ConflictError, createProduct(), deleteProduct(), destroyCloudinaryImage() (+23 more)

### Community 13 - "PurchasesView.tsx"
Cohesion: 0.10
Nodes (30): DeletePurchaseDialog(), DeletePurchaseDialogProps, ACTIONS, PurchaseActionsMenu(), PurchaseActionsMenuProps, PurchasesFooter(), PurchasesFooterProps, PurchasesHeader() (+22 more)

### Community 14 - "Package Group"
Cohesion: 0.08
Nodes (30): eslintConfig, dependencies, next@16.4.6, react@19.3.0, react-dom@19.3.0, devDependencies, eslint@^9, eslint-config-next@16.4.6 (+22 more)

### Community 15 - "SalesOrdersView.tsx"
Cohesion: 0.26
Nodes (12): OrderActionsMenuProps, formatOrderTime(), pad(), DateGroup, DraftOrderInput, DraftOrderItemInput, OrderFinancials, OrderItem (+4 more)

### Community 16 - "auth.routes.js"
Cohesion: 0.10
Nodes (31): bcrypt, clearAuthCookies(), cookieOptions(), DUMMY_PASSWORD_HASH, login(), logout(), me(), refresh() (+23 more)

### Community 17 - "financials.js"
Cohesion: 0.21
Nodes (21): evaluateCustomerCreditLimit(), nonNegativeMoney(), aggregateCustomerFinancials(), aggregateSupplierFinancials(), deriveCustomerFinancialSummary(), deriveSupplierFinancialSummary(), mongoose, nonNegativeMoney() (+13 more)

### Community 18 - "customer.controller.js"
Cohesion: 0.08
Nodes (58): buildCustomerChanges(), CITIES, cleanString(), createCustomer(), CUSTOMER_TYPES, customerResponse(), deleteCustomer(), financialBusinessId() (+50 more)

### Community 19 - "Brand Controller"
Cohesion: 0.12
Nodes (34): listAlertsHandler(), cleanString(), ConflictError, createBrand(), escapeRegex(), findOwnedBrand(), getBrandById(), handleControllerError() (+26 more)

### Community 20 - "SuppliersView.tsx"
Cohesion: 0.12
Nodes (23): DeleteSupplierDialog(), DeleteSupplierDialogProps, SupplierActionsMenu(), SupplierFilters(), SupplierKpis(), SupplierKpisProps, PAGE_SIZES, SuppliersFooter() (+15 more)

### Community 21 - "financials.js"
Cohesion: 0.16
Nodes (27): cleanString(), OpeningBalancePaymentConflictError, OpeningBalancePaymentNotFoundError, OpeningBalancePaymentValidationError, recordOpeningBalancePayment(), scopedFilter(), buildLegacyBalancePayment(), buildPaymentLabel() (+19 more)

### Community 22 - "supplier.service.ts"
Cohesion: 0.38
Nodes (13): load(), assertOk(), createSupplier(), deleteSupplier(), fetchSupplier(), fetchSuppliers(), formatDate(), readJson() (+5 more)

### Community 23 - "inventory/page.tsx"
Cohesion: 0.10
Nodes (26): AdjustStockPanel(), changeDirection(), changeQuantity(), changeUnit(), clampQuantity(), handleSubmit(), stepQuantity(), InventoryEmptyState() (+18 more)

### Community 24 - "Supplier Detail Data"
Cohesion: 0.13
Nodes (22): DOT_CLASSES, SupplierActivityTimelineProps, MasterProfileRow, Purchase, PurchaseDelivery, PurchaseLine, SupplierInvoiceRow, SupplierPaymentRow (+14 more)

### Community 25 - "session.service.js"
Cohesion: 0.19
Nodes (20): closeSessionsForUser(), closeSessionStreams(), markSidRevoked(), withUserLock(), createSession(), mongoose, notifyStreamClosure(), rawId() (+12 more)

### Community 26 - "CustomersView.tsx"
Cohesion: 0.10
Nodes (17): CustomersPage(), CustomerFilters(), handleDeleteCustomer(), CustomersFooter(), CustomersFooterProps, CustomersHeader(), CustomersHeaderProps, CustomersView() (+9 more)

### Community 27 - "Dashboard Utilities"
Cohesion: 0.19
Nodes (25): fetchDashboardSnapshot(), PERIODS, ActivitySeed, addDays(), chartGeometry(), collectLowStockRows(), getActivityItems(), getDashboardKpis() (+17 more)

### Community 28 - "mongoose"
Cohesion: 0.16
Nodes (21): adjustStock(), cleanString(), ConflictError, deleteStockMovement(), findOwnedMovement(), getMovements(), handleControllerError(), isTenantEnforced() (+13 more)

### Community 29 - "EditCustomerDialog.tsx"
Cohesion: 0.13
Nodes (19): OPENING_BALANCE_PAYMENT_METHODS, formatDate(), formatRs(), newPaymentKey(), OpeningBalancePaymentSection(), handleSubmit(), OpeningBalancePaymentSectionProps, OpeningBalancePaymentInput (+11 more)

### Community 30 - "Invite Service"
Cohesion: 0.18
Nodes (19): acceptInvite(), bcrypt, businessIdFor(), createInvite(), listInvites(), revokeInvite(), validateInvite(), normalizeEmail() (+11 more)

### Community 31 - "CustomerProfile.tsx"
Cohesion: 0.17
Nodes (13): CustomerProfilePage(), SupplierProfilePage(), CustomerProfile(), CustomerProfileProps, ProfileTab, TABS, DeleteCustomerDialog(), PROFILE_BUTTON_DANGER_ICON (+5 more)

### Community 32 - "profile.ts"
Cohesion: 0.22
Nodes (14): CustomerAccountDossier(), CustomerAccountDossierProps, DetailRow(), TONE_CLASSES, CustomerNotes(), CustomerNotesProps, TONE_CLASSES, buildCustomerActivity() (+6 more)

### Community 33 - "brands/index.ts"
Cohesion: 0.05
Nodes (70): BrandsPage(), BrandAutocomplete(), handleKeyDown(), selectBrand(), BrandAutocompleteProps, DropdownPosition, BrandDetailDialog(), BrandDetailDialogProps (+62 more)

### Community 34 - "data.ts"
Cohesion: 0.10
Nodes (21): FILTERS, MOVEMENT_BADGE_CLASS, MOVEMENT_ROW_CLASS, MovementFilter, MovementsLedgerProps, SEVERITY_ORDER, SortKey, STATUS_BADGE_CLASS (+13 more)

### Community 35 - "alert-engine.test.js"
Cohesion: 0.17
Nodes (10): makeCustomer(), makeProduct(), makePurchase(), makeSale(), makeSupplier(), mongoose, nextSuffix(), NOW (+2 more)

### Community 36 - "customers/types.ts"
Cohesion: 0.15
Nodes (25): EMPTY_FORM, CustomerFiltersProps, BALANCE_TABS, CITY_OPTIONS, CUSTOMER_TYPE_OPTIONS, ROUTE_FILTER_OPTIONS, ROUTE_OPTIONS, SORT_OPTIONS (+17 more)

### Community 37 - "auth.js"
Cohesion: 0.17
Nodes (15): bcrypt, main(), mongoose, normalizeEmail(), parseArgs(), path, runCreateOwner(), slugify() (+7 more)

### Community 38 - "Payment Integrity Test"
Cohesion: 0.18
Nodes (15): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), customerPayload(), loginAs() (+7 more)

### Community 39 - "alert-events.service.js"
Cohesion: 0.10
Nodes (31): alertsStreamHandler(), accessTokenExpiresAtMs(), addToRegistry(), cleanupStream(), closeStream(), crypto, ensureVersion(), getAccessTokenFromRequest() (+23 more)

### Community 40 - "SaleOrder.js"
Cohesion: 0.07
Nodes (35): applyBackfill(), collectCounts(), databaseNameFromUri(), main(), missingBusinessIdFilter(), mongoose, parseArgs(), path (+27 more)

### Community 41 - "SuppliersView"
Cohesion: 0.16
Nodes (10): SuppliersView(), applySupplierList(), confirmSupplierDelete(), handleExport(), handleSupplierSaved(), load(), downloadCsv(), escapeCsv() (+2 more)

### Community 42 - "inventory/utils.ts"
Cohesion: 0.21
Nodes (12): InventoryKpis(), InventoryKpisProps, deriveStockStatus(), formatCompactRs(), formatMovementTime(), formatRs(), MOVEMENT_LABELS, movementToEntry() (+4 more)

### Community 43 - "middlewares.test.js"
Cohesion: 0.18
Nodes (12): express-rate-limit@^8.7.5, requireRole(), allowedOrigins(), checkOrigin(), requestOrigin(), UNSAFE_METHODS, validate(), express (+4 more)

### Community 44 - "Tsconfig Group"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 45 - "Units Group"
Cohesion: 0.22
Nodes (19): orderedBaseQuantityOf(), receivedBaseQuantityOf(), receivingProgress(), assertPositiveQuantity(), CANONICAL_UNITS, cleanString(), convertPrice(), formatStock() (+11 more)

### Community 46 - "ReceivePurchaseDialog.tsx"
Cohesion: 0.31
Nodes (8): initialValues(), itemKey(), ReceivedValues, ReceivePurchaseDialog(), handleSubmit(), receiveAll(), ReceivePurchaseDialogProps, PurchaseReceiveInput

### Community 47 - "Password Reset Service"
Cohesion: 0.18
Nodes (20): bcrypt, forgotPassword(), resetPassword(), APP_URL(), escapeHtml(), formatDate(), invitationEmail(), layout() (+12 more)

### Community 48 - "backend/package.json"
Cohesion: 0.18
Nodes (12): jsonwebtoken@^9.0.2, devDependencies, jest@^30.5.2, nodemon@^3.1.9, supertest@^7.3.2, main, name, private (+4 more)

### Community 49 - "alerts/index.ts"
Cohesion: 0.15
Nodes (23): AlertsContext, AlertsContextValue, AlertsProvider(), load(), emptyStreamState(), instanceFromEventId(), StreamState, assertOk() (+15 more)

### Community 50 - "SupplierDetailPage.tsx"
Cohesion: 0.18
Nodes (13): BADGE_TONES, METRIC_SURFACES, PROFILE_BUTTON_PRIMARY, PROFILE_BUTTON_QUIET, ProfileBadge(), ProfileTabItem, ProfileTone, VALUE_TONES (+5 more)

### Community 51 - "opening-balance-payments.test.js"
Cohesion: 0.36
Nodes (11): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), loginAs(), payCustomer() (+3 more)

### Community 52 - "CustomerAutocompleteProps"
Cohesion: 0.29
Nodes (7): load(), DeleteCustomerDialogProps, fetchCustomers(), Customer, CustomerAutocompleteProps, useCustomerLookup(), load()

### Community 53 - "AddSupplierForm"
Cohesion: 0.22
Nodes (9): AddSupplierForm(), handleSubmit(), loadCode(), resetForm(), save(), ProductMultiSelect(), handleKeyDown(), toggleProduct() (+1 more)

### Community 54 - "Lifecycle Integrity Test"
Cohesion: 0.22
Nodes (10): cookieHeader(), createApiProduct(), createApiSupplier(), loginAs(), purchasePayload(), randomSuffix(), request, seedAuth() (+2 more)

### Community 55 - "customer.service.ts"
Cohesion: 0.16
Nodes (23): AddCustomerForm(), handleSubmit(), loadCode(), resetForm(), Field(), SectionCard(), SelectShell(), EditCustomerDialog() (+15 more)

### Community 56 - "Auth Api"
Cohesion: 0.14
Nodes (14): Auth API Contract, Auth Identity Model, Invite Role Rules, Auth OpenAPI Contract, Origin And Referer Check, Password Reset Flow, Auth Phase 3 Endpoints, Auth Rate Limits (+6 more)

### Community 57 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, bcryptjs@^2.4.3, cloudinary@^2.5.1, cookie-parser@^1.4.7, express@^4.21.2, helmet@^8.3.0, mongoose@^8.9.5, multer@^1.4.5-lts.1 (+6 more)

### Community 58 - "stock-integrity.test.js"
Cohesion: 0.09
Nodes (19): mongoose, productSchema, customerSeed(), seedCustomer(), createProduct(), createSupplier(), productApiPayload(), randomSku() (+11 more)

### Community 59 - "formatRs"
Cohesion: 0.26
Nodes (10): CustomerProfileSummary(), CustomerProfileSummaryProps, getCustomerFinancials(), formatRs(), PROFILE_METRIC_GRID, ProfileMetric(), SupplierDetailSummary(), SupplierDetailSummaryProps (+2 more)

### Community 60 - "useCustomerProfile.ts"
Cohesion: 0.36
Nodes (8): useCustomerProfile(), load(), fetchCustomer(), applyCustomerOrderMetrics(), customerMatchesOrder(), findCustomerForOrder(), phoneDigits(), handleOpenCustomer()

### Community 61 - "customers/utils.ts"
Cohesion: 0.24
Nodes (12): CustomerActionsMenu(), CustomerActionsMenuProps, CustomerKpis(), CustomerKpisProps, CustomersTable(), CustomersTableProps, OutstandingCell(), formatNumber() (+4 more)

### Community 62 - "phase6b-tenant.test.js"
Cohesion: 0.46
Nodes (7): cookieHeader(), createCustomer(), createProduct(), createSupplier(), loginAs(), request, seed()

### Community 63 - "alerts/utils.ts"
Cohesion: 0.09
Nodes (40): AlertItemCard(), ACTION_LABELS, CATEGORY_ICONS, CATEGORY_LABELS, CURRENCY_METRIC_KEYS, DATE_METRIC_KEYS, ENTITY_LABELS, METRIC_LABELS (+32 more)

### Community 64 - "auth.middleware.js"
Cohesion: 0.32
Nodes (10): businessIdFor(), canManage(), changeRole(), deactivateUser(), listUsers(), authenticate(), getAccessToken(), findActiveSessionBySid() (+2 more)

### Community 65 - "setup-dotenv.test.js"
Cohesion: 0.17
Nodes (9): dotenv@^16.6.1, backendDir, dotenv, envPath, { execFileSync }, fs, path, setupPath (+1 more)

### Community 66 - "app.js"
Cohesion: 0.19
Nodes (11): allowedOrigins, cookieParser, cors, express, helmet, errorHandler(), createCustomerRequest(), createProduct() (+3 more)

### Community 67 - "gemini.service.js"
Cohesion: 0.38
Nodes (6): @google/genai@^3.6.1, getGeminiClient(), { GoogleGenAI }, isGeminiConfigured(), isPlaceholder(), @google/genai

### Community 69 - "Supplier Financials Test"
Cohesion: 0.33
Nodes (10): cookieHeader(), createProduct(), createPurchase(), createSupplier(), item(), loginAs(), purchasePayload(), randomSuffix() (+2 more)

### Community 70 - "SalesOrdersView.tsx"
Cohesion: 0.14
Nodes (20): NewOrderDialog(), NewOrderDialogProps, SalesFilters(), SalesFiltersProps, STATUS_TABS, SalesOrdersHeader(), SalesOrdersHeaderProps, handleExport() (+12 more)

### Community 72 - "OrderFormDialog.tsx"
Cohesion: 0.10
Nodes (28): status(), CustomerAutocomplete(), handleKeyDown(), selectCustomer(), EditOrderDialog(), EditOrderDialogProps, canonicalSalePrice(), EditableItem (+20 more)

### Community 73 - "apiFetch"
Cohesion: 0.15
Nodes (30): apiFetch(), isAuthEndpoint(), isBrowser(), isPublicAuthPath(), redirectToExpiredSession(), refreshSession(), save(), PurchasesView() (+22 more)

### Community 74 - "proxy.ts"
Cohesion: 0.47
Nodes (5): config, hasAuthCookie(), isPublicPath(), proxy(), PUBLIC_PATHS

### Community 75 - "Customer Financials Test"
Cohesion: 0.35
Nodes (9): cookieHeader(), createCustomer(), createProduct(), createSale(), customerPayload(), loginAs(), randomSuffix(), request (+1 more)

### Community 77 - "Inventory Api"
Cohesion: 0.20
Nodes (10): Adjust Stock Endpoint, Inventory API Contract, Movement Flavor Breakdown, Movement Deletion Contract, Stock Movement Ledger, Movement Party Name Snapshot, Compensating Stock Movement Reversal, Immutable Stock Movements (+2 more)

### Community 78 - "Implementation Progress"
Cohesion: 0.20
Nodes (9): Purchase Standalone Compensation, Centralized Financial Recalculation, Standalone Compensation Rollback, Opening Balance Immutability, Phase 1 Customer And Supplier Financial Records, roundMoney Helper, runWithSession Helper, Serialized Recomputation Queue (+1 more)

### Community 79 - "Agents Group"
Cohesion: 0.20
Nodes (8): Cloudinary Upload Requirements, Feature Based Architecture, Next.js Breaking Changes Notice, Frontend Agent Rules, API Service Layer Rules, State Management Priority, TypeScript Rules, Cloudinary Configuration

### Community 81 - "dashboard/types.ts"
Cohesion: 0.12
Nodes (27): formatNumber(), DashboardPage(), CriticalLowStock(), DashboardQuickActions(), DashboardView(), DataSourceStrip(), ICON, OperationalActivity() (+19 more)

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

### Community 89 - "suppliers/types.ts"
Cohesion: 0.16
Nodes (23): EMPTY_FORM, Field(), FieldProps, SectionCard(), PAYABLE_TABS, SupplierFiltersProps, GRACE_DAY_OPTIONS, HUB_OPTIONS (+15 more)

### Community 91 - "Readme Group"
Cohesion: 0.25
Nodes (8): First Owner Bootstrap Contract, Auth Phase 8 Deferrals, Auth Foundation Phase 2, First Owner Bootstrap, Backend Phase 8 Deferrals, Backend Rollout Flags, Backend StockFlow API, Test Database Guard

### Community 92 - "SupplierPurchaseLedger.tsx"
Cohesion: 0.25
Nodes (10): priceBasisLabel(), PROFILE_BUTTON_SECONDARY, exportPurchases(), FILTERS, PurchaseRow(), STATUS_TONES, StatusFilter, SupplierPurchaseLedger() (+2 more)

### Community 93 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, create-owner, dev, migrate:auth-tenancy, migrate:indexes, start, test, test:watch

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
Cohesion: 0.12
Nodes (18): AppShell(), intelligenceMenu, mainMenu, NavGroup(), NavItem, roleLabel(), SidebarIcon(), sidebarIcons (+10 more)

### Community 102 - "Customers Api"
Cohesion: 0.33
Nodes (6): Customers API Contract, Customer Create Rules, Customer DTO, Customer Ledger Code, Customer Phone Normalization, Customer Update Preservation

### Community 104 - "lifecycle.js"
Cohesion: 0.40
Nodes (4): PURCHASE_FLOW, PURCHASE_STATUSES, SALE_FLOW, SALE_STATUSES

### Community 105 - "CreatePurchaseView"
Cohesion: 0.19
Nodes (21): availableStock(), CreatePurchaseView(), addProductRow(), handleBarcodeScan(), handleProductSelect(), handlePurchaseDateChange(), handleRemoveItem(), handleSupplierQueryChange() (+13 more)

### Community 111 - "Suppliers Api"
Cohesion: 0.40
Nodes (5): Supplier Code Generator, Suppliers API Contract, Supplier DTO, Supplier Product ID Pruning, Supplier Update Preservation

### Community 113 - "Project Memory"
Cohesion: 0.40
Nodes (5): Auth Phases 1 And 2, Invite Only Registration, JWT Refresh Session Lifecycle, Phase 8 Auth Deferrals, Auth And Tenant Rollout Flags

### Community 116 - "Implementation Progress"
Cohesion: 0.50
Nodes (4): Conditional Role Authorization, Lifecycle Transition Rules, Phase 4 Sales And Purchase Lifecycle Integrity, Tenant Fail Closed

### Community 118 - "alert-stream.test.js"
Cohesion: 0.07
Nodes (27): connectDB(), mongoose, isPlaceholder(), REQUIRED_SECRETS, validateAuthEnv(), http, path, startServer() (+19 more)

### Community 120 - "AlertsView.tsx"
Cohesion: 0.38
Nodes (7): NotificationsPage(), AlertsHeader(), AlertsList(), AlertsView(), useAlerts(), formatAlertCount(), formatAlertTime()

### Community 121 - "subscribeAlertsStream"
Cohesion: 0.36
Nodes (7): integerOr(), parseFrame(), subscribeAlertsStream(), connect(), notifyClose(), processFrame(), scheduleReconnect()

### Community 123 - "RecordPaymentDialog.tsx"
Cohesion: 0.27
Nodes (7): newPaymentKey(), RecordPaymentDialog(), RecordPaymentDialogProps, SalesKpis(), SalesKpisProps, formatRs(), SalesKpisData

### Community 125 - "Window Group"
Cohesion: 1.00
Nodes (3): Three window-control dots depicted in the icon, Window Icon SVG (16x16 gray line-art), Window frame glyph depicted in the icon

### Community 139 - "CreatePurchaseView.tsx"
Cohesion: 0.16
Nodes (16): CreatePurchaseHeader(), CreatePurchaseHeaderProps, PurchasePreviewDialogProps, PurchaseSummaryCard(), PurchaseSummaryCardProps, PAYMENT_METHODS, PURCHASE_FORM_STATUSES, PurchaseAmountView (+8 more)

## Ambiguous Edges - Review These
- `Movement Deletion Contract` → `Compensating Stock Movement Reversal`  [AMBIGUOUS]
  backend/docs/inventory-api.md · relation: conceptually_related_to
- `Public Business API Decision` → `Brands Enforce Tenant Auth`  [AMBIGUOUS]
  PROJECT_MEMORY.md · relation: conceptually_related_to

## Knowledge Gaps
- **79 isolated node(s):** `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization`, `Customer Update Preservation`, `Supplier Code Generator` (+74 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 624 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `handleSubmit()` connect `OrderFormDialog.tsx` to `units.ts`?**
  _High betweenness centrality (0.414) - this node is a cross-community bridge._
- **What connects `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization` to the rest of the system?**
  _79 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `auth.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06105834464043419 - nodes in this community are weakly interconnected._
- **Why does `status()` connect `OrderFormDialog.tsx` to `alert-engine.test.js`?**
  _High betweenness centrality (0.414) - this node is a cross-community bridge._
- **Should `Purchase Controller` be split into smaller, more focused modules?**
  _Cohesion score 0.12525252525252525 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Movement Deletion Contract` and `Compensating Stock Movement Reversal`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Public Business API Decision` and `Brands Enforce Tenant Auth`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._