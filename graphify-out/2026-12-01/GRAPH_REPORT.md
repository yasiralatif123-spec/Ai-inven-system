# Graph Report - inv_system  (2026-12-01)

## Corpus Check
- 314 files · ~196,898 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .example 1, .ico 1)

## Summary
- 2536 nodes · 6846 edges · 137 communities (105 shown, 32 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 272 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f9ff5cce`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- auth.service.ts
- CustomerProfile.tsx
- Purchase Controller
- app.js
- Sale Order Controller
- formatStockWithPieces
- products/types.ts
- customer.controller.js
- units.ts
- migrate-indexes.js
- Sales Orders View
- OrdersTable.tsx
- Product Controller
- PurchasesView.tsx
- Package Group
- SalesOrdersView.tsx
- auth.routes.js
- PurchaseItemsTableProps
- supplier.controller.js
- Brand Controller
- suppliers/types.ts
- financials.js
- react
- inventory/page.tsx
- Supplier Detail Data
- session.service.js
- CustomersView.tsx
- Dashboard Utilities
- mongoose
- EditCustomerDialog.tsx
- Invite Service
- AlertItemCard.tsx
- ProductAutocomplete.tsx
- Brands View
- products/types.ts
- alert-engine.test.js
- customers/types.ts
- create-owner.js
- Payment Integrity Test
- alert-events.service.js
- SaleOrder.js
- Brands Utilities
- brands/index.ts
- middlewares.test.js
- Tsconfig Group
- Units Group
- ReceivePurchaseDialog.tsx
- Password Reset Service
- backend/package.json
- alerts/index.ts
- brands/types.ts
- opening-balance-payments.test.js
- CustomerAutocompleteProps
- BrandDetailDialog.tsx
- Lifecycle Integrity Test
- customer.service.ts
- Auth Api
- dependencies
- stock-integrity.test.js
- upload.middleware.js
- BrandAutocomplete.tsx
- customers/utils.ts
- PurchaseContextCardProps
- alerts/utils.ts
- auth.middleware.js
- setup-dotenv.test.js
- app.js
- enforcement.middleware.js
- PurchaseSummaryCardProps
- Supplier Financials Test
- NewOrderDialog.tsx
- OrdersTableProps
- OrderFormDialog.tsx
- apiFetch
- proxy.ts
- Customer Financials Test
- PurchaseContextCard.tsx
- Inventory Api
- Implementation Progress
- Agents Group
- CustomerInvoicesProps
- dashboard/types.ts
- Skill Group
- Sales Orders Api
- Purchases Api
- Tenancy Group
- sale-order-cancellation.test.js
- Brand
- Customers Table
- Supplier Filters
- Suppliers Table
- Readme Group
- SupplierPurchaseLedger.tsx
- scripts
- Project Memory
- Brands Api
- Implementation Progress
- templates.js
- Customer Actions Menu
- OrderActionsMenu.tsx
- PurchasesView
- AppShell
- Customers Api
- DeletePurchaseDialogProps
- lifecycle.js
- CreatePurchaseView
- PurchaseActionsMenuProps
- EditOrderDialog.tsx
- CancelOrderDialogProps
- Sales Filters
- SuppliersFooterProps
- Suppliers Api
- cloudinary
- Project Memory
- Agents Group
- helmet
- Implementation Progress
- CustomerOrdersLedgerProps
- alert-stream.test.js
- AlertsView.tsx
- subscribeAlertsStream
- RecordPaymentDialog.tsx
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
- PurchasesTableProps

## God Nodes (most connected - your core abstractions)
1. `react` - 79 edges
2. `apiFetch()` - 68 edges
3. `mongoose` - 38 edges
4. `SalesOrdersView()` - 37 edges
5. `CreatePurchaseView()` - 37 edges
6. `next` - 37 edges
7. `AppShell()` - 36 edges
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
- `Movement Deletion Contract` --conceptually_related_to--> `Compensating Stock Movement Reversal`  [AMBIGUOUS]
  backend/docs/inventory-api.md → IMPLEMENTATION_PROGRESS.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Window icon visual elements** — frontend_public_window_icon, frontend_public_window_window_frame, frontend_public_window_control_dots [EXTRACTED 1.00]
- **Auth And Tenancy Rollout Stack** — backend_docs_auth_api_contract, backend_docs_tenancy_foundation, backend_readme_rollout_flags, backend_docs_brands_api_enforce_tenant_auth, implementation_progress_tenant_fail_closed [INFERRED 0.85]
- **Integrity Phase Progression** — implementation_progress_phase1_financial_records, implementation_progress_phase2_payment_accounting, implementation_progress_phase3_stock_integrity, implementation_progress_phase4_lifecycle_integrity [INFERRED 0.85]
- **Payment Integrity Mechanisms** — implementation_progress_payment_record_schema, implementation_progress_idempotency_key, implementation_progress_conditional_atomic_updates, implementation_progress_opening_balance_immutability [INFERRED 0.85]

## Communities (137 total, 32 thin omitted)

### Community 0 - "auth.service.ts"
Cohesion: 0.06
Nodes (46): ForgotPasswordPage(), metadata, inter, jetbrainsMono, metadata, RootLayout(), LoginPage(), metadata (+38 more)

### Community 1 - "CustomerProfile.tsx"
Cohesion: 0.07
Nodes (63): CustomerProfilePage(), SupplierProfilePage(), CustomerAccountDossier(), CustomerAccountDossierProps, DetailRow(), TONE_CLASSES, CustomerInvoices(), CustomerNotes() (+55 more)

### Community 2 - "Purchase Controller"
Cohesion: 0.13
Nodes (44): applyStockReceipt(), basePurchasePrice(), buildPurchaseChanges(), clamp(), cleanString(), ConflictError, createPurchase(), createReceiptEntry() (+36 more)

### Community 3 - "app.js"
Cohesion: 0.09
Nodes (39): mongoose, userSchema, cookieHeader(), loginAs(), request, seed(), cookieHeader(), createBrandAs() (+31 more)

### Community 4 - "Sale Order Controller"
Cohesion: 0.14
Nodes (41): applyStockAdjustments(), buildOrderChanges(), clamp(), cleanString(), ConflictError, createSaleOrder(), customerIdOf(), deleteSaleOrder() (+33 more)

### Community 5 - "formatStockWithPieces"
Cohesion: 0.12
Nodes (27): formatStockWithPieces(), DropdownPosition, ProductPicker(), handleKeyDown(), selectProduct(), ProductPickerProps, PurchaseDetailDialog(), PurchaseDetailDialogProps (+19 more)

### Community 6 - "products/types.ts"
Cohesion: 0.20
Nodes (15): DetailItem(), Flag(), ProductDetailModal(), handleDelete(), ProductDetailModalProps, ProductsPage(), ProductsPageContent(), load() (+7 more)

### Community 7 - "customer.controller.js"
Cohesion: 0.05
Nodes (80): alertQuerySchema, alertsStreamHandler(), listAlertsHandler(), { z }, buildCustomerChanges(), CITIES, cleanString(), createCustomer() (+72 more)

### Community 8 - "units.ts"
Cohesion: 0.08
Nodes (46): CANONICAL_PRICE_DECIMALS, convertPrice(), fromBasePieces(), normalizeUnit(), parseCanonicalPrice(), parseMoneyInput(), PIECES_PER_UNIT, priceForUnit() (+38 more)

### Community 9 - "migrate-indexes.js"
Cohesion: 0.20
Nodes (16): ALERT_INDEXES, databaseNameFromUri(), findCompoundUniqueIndex(), findOldGlobalUniqueIndex(), getIndexes(), main(), mongoose, parseArgs() (+8 more)

### Community 10 - "Sales Orders View"
Cohesion: 0.11
Nodes (29): handleCreateSale(), handleRecordPayment(), useCustomerProfile(), load(), SalesOrdersView(), handleCancelConfirm(), handleCreateOrder(), handleDeleteOrder() (+21 more)

### Community 11 - "OrdersTable.tsx"
Cohesion: 0.14
Nodes (16): RecentOrders(), RecentOrdersProps, CancelOrderDialog(), DeleteOrderDialog(), DeleteOrderDialogProps, itemLabel(), OrdersTable(), SalesKpis() (+8 more)

### Community 12 - "Product Controller"
Cohesion: 0.15
Nodes (28): ensureCloudinaryConfigured(), getCloudinaryConfig(), buildProductMovement(), canonicalPriceFromBody(), ConflictError, createProduct(), deleteProduct(), destroyCloudinaryImage() (+20 more)

### Community 13 - "PurchasesView.tsx"
Cohesion: 0.17
Nodes (20): DeletePurchaseDialog(), ACTIONS, PurchaseActionsMenu(), PurchasesSummary(), PurchasesSummaryProps, PurchasesTable(), STATUS_CLASSES, PurchasesToolbar() (+12 more)

### Community 14 - "Package Group"
Cohesion: 0.08
Nodes (31): eslintConfig, dependencies, next@16.4.6, react@19.3.0, react-dom@19.3.0, devDependencies, eslint@^9, eslint-config-next@16.4.6 (+23 more)

### Community 15 - "SalesOrdersView.tsx"
Cohesion: 0.24
Nodes (17): SalesFilters(), STATUS_TABS, formatOrderTime(), pad(), DateFilter, DateGroup, DraftOrderInput, DraftOrderItemInput (+9 more)

### Community 16 - "auth.routes.js"
Cohesion: 0.13
Nodes (21): clientIp(), createLimiter(), forgotPasswordLimiter, inviteValidateLimiter, loginLimiter, optionsFor(), { rateLimit, ipKeyGenerator }, refreshLimiter (+13 more)

### Community 18 - "supplier.controller.js"
Cohesion: 0.15
Nodes (30): express@^4.21.2, buildSupplierChanges(), cleanString(), createSupplier(), deleteSupplier(), findOwnedSupplier(), generateSupplierCode(), getNextSupplierCode() (+22 more)

### Community 19 - "Brand Controller"
Cohesion: 0.21
Nodes (24): cleanString(), ConflictError, createBrand(), escapeRegex(), findOwnedBrand(), getBrandById(), handleControllerError(), isTenantEnforced() (+16 more)

### Community 20 - "suppliers/types.ts"
Cohesion: 0.06
Nodes (52): SuppliersPage(), usePurchaseLookups(), loadProducts(), loadSuppliers(), DeleteSupplierDialog(), DeleteSupplierDialogProps, SupplierActionsMenu(), PAYABLE_TABS (+44 more)

### Community 21 - "financials.js"
Cohesion: 0.16
Nodes (26): cleanString(), OpeningBalancePaymentConflictError, OpeningBalancePaymentNotFoundError, OpeningBalancePaymentValidationError, recordOpeningBalancePayment(), scopedFilter(), buildLegacyBalancePayment(), buildPaymentLabel() (+18 more)

### Community 22 - "react"
Cohesion: 0.08
Nodes (39): AddSupplierForm(), handleSubmit(), loadCode(), resetForm(), save(), EMPTY_FORM, Field(), FieldProps (+31 more)

### Community 23 - "inventory/page.tsx"
Cohesion: 0.08
Nodes (31): InventoryEmptyState(), InventoryEmptyStateProps, InventoryKpis(), InventoryKpisProps, MovementsLedger(), SEVERITY_ORDER, SortKey, STATUS_BADGE_CLASS (+23 more)

### Community 24 - "Supplier Detail Data"
Cohesion: 0.10
Nodes (27): PROFILE_METRIC_GRID, DOT_CLASSES, SupplierActivityTimelineProps, SupplierDetailSummary(), SupplierDetailSummaryProps, MasterProfileRow, PurchaseDelivery, PurchaseLine (+19 more)

### Community 25 - "session.service.js"
Cohesion: 0.16
Nodes (24): bcrypt, clearAuthCookies(), cookieOptions(), DUMMY_PASSWORD_HASH, login(), logout(), me(), refresh() (+16 more)

### Community 26 - "CustomersView.tsx"
Cohesion: 0.08
Nodes (19): CustomersPage(), CustomerFilters(), handleDeleteCustomer(), CustomersFooter(), CustomersFooterProps, CustomersHeader(), CustomersHeaderProps, CustomersView() (+11 more)

### Community 27 - "Dashboard Utilities"
Cohesion: 0.15
Nodes (29): load(), fetchInventoryProducts(), fetchStockMovements(), fetchDashboardSnapshot(), PERIODS, ActivitySeed, addDays(), chartGeometry() (+21 more)

### Community 28 - "mongoose"
Cohesion: 0.14
Nodes (24): adjustStock(), cleanString(), ConflictError, deleteStockMovement(), findOwnedMovement(), getMovements(), handleControllerError(), isTenantEnforced() (+16 more)

### Community 29 - "EditCustomerDialog.tsx"
Cohesion: 0.21
Nodes (10): OPENING_BALANCE_PAYMENT_METHODS, formatDate(), formatRs(), newPaymentKey(), OpeningBalancePaymentSection(), handleSubmit(), OpeningBalancePaymentSectionProps, OpeningBalancePaymentInput (+2 more)

### Community 30 - "Invite Service"
Cohesion: 0.18
Nodes (19): acceptInvite(), bcrypt, businessIdFor(), createInvite(), listInvites(), revokeInvite(), validateInvite(), normalizeEmail() (+11 more)

### Community 31 - "AlertItemCard.tsx"
Cohesion: 0.15
Nodes (19): AlertItemCard(), ACTION_LABELS, CATEGORY_ICONS, CATEGORY_LABELS, CURRENCY_METRIC_KEYS, DATE_METRIC_KEYS, ENTITY_LABELS, METRIC_LABELS (+11 more)

### Community 32 - "ProductAutocomplete.tsx"
Cohesion: 0.22
Nodes (6): DropdownPosition, formatPrice(), ProductAutocomplete(), handleKeyDown(), selectProduct(), ProductAutocompleteProps

### Community 33 - "Brands View"
Cohesion: 0.11
Nodes (10): BrandsPage(), BrandFilters(), BrandsHeader(), BrandsHeaderProps, BrandStatusDialog(), BrandsView(), confirmStatus(), FormState (+2 more)

### Community 34 - "products/types.ts"
Cohesion: 0.09
Nodes (26): AdjustStockPanel(), changeDirection(), changeQuantity(), changeUnit(), clampQuantity(), handleSubmit(), stepQuantity(), AdjustStockPanelProps (+18 more)

### Community 35 - "alert-engine.test.js"
Cohesion: 0.15
Nodes (10): makeCustomer(), makeProduct(), makePurchase(), makeSale(), makeSupplier(), mongoose, nextSuffix(), NOW (+2 more)

### Community 36 - "customers/types.ts"
Cohesion: 0.16
Nodes (24): EMPTY_FORM, BALANCE_TABS, CITY_OPTIONS, CUSTOMER_TYPE_OPTIONS, ROUTE_FILTER_OPTIONS, ROUTE_OPTIONS, SORT_OPTIONS, STATUS_FILTER_OPTIONS (+16 more)

### Community 37 - "create-owner.js"
Cohesion: 0.17
Nodes (12): bcrypt, main(), mongoose, normalizeEmail(), parseArgs(), path, runCreateOwner(), slugify() (+4 more)

### Community 38 - "Payment Integrity Test"
Cohesion: 0.18
Nodes (15): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), customerPayload(), loginAs() (+7 more)

### Community 39 - "alert-events.service.js"
Cohesion: 0.07
Nodes (45): isPlaceholder(), REQUIRED_SECRETS, validateAuthEnv(), http, path, startServer(), accessTokenExpiresAtMs(), addToRegistry() (+37 more)

### Community 40 - "SaleOrder.js"
Cohesion: 0.06
Nodes (46): applyBackfill(), collectCounts(), databaseNameFromUri(), main(), missingBusinessIdFilter(), mongoose, parseArgs(), path (+38 more)

### Community 41 - "Brands Utilities"
Cohesion: 0.19
Nodes (15): BrandFormDialog(), submit(), BrandFormDialogProps, BRAND_DESCRIPTION_MAX_LENGTH, BRAND_NAME_MAX_LENGTH, CreateBrandInput, asBoolean(), asNumber() (+7 more)

### Community 42 - "brands/index.ts"
Cohesion: 0.22
Nodes (18): useBrands(), load(), UseBrandsOptions, assertOk(), BrandQueryOptions, BrandSearchResult, createBrand(), extractBrand() (+10 more)

### Community 43 - "middlewares.test.js"
Cohesion: 0.22
Nodes (10): requireRole(), allowedOrigins(), checkOrigin(), requestOrigin(), UNSAFE_METHODS, validate(), express, { ipKeyGenerator } (+2 more)

### Community 44 - "Tsconfig Group"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 45 - "Units Group"
Cohesion: 0.20
Nodes (22): orderedBaseQuantityOf(), receivedBaseQuantityOf(), receivingProgress(), assertPositiveQuantity(), CANONICAL_UNITS, cleanString(), convertPrice(), formatStock() (+14 more)

### Community 46 - "ReceivePurchaseDialog.tsx"
Cohesion: 0.24
Nodes (8): initialValues(), itemKey(), ReceivedValues, ReceivePurchaseDialog(), handleSubmit(), receiveAll(), ReceivePurchaseDialogProps, PurchaseReceiveInput

### Community 47 - "Password Reset Service"
Cohesion: 0.23
Nodes (14): bcrypt, forgotPassword(), resetPassword(), isConfigured(), { Resend }, resendClient(), sendEmail(), consumePasswordResetToken() (+6 more)

### Community 48 - "backend/package.json"
Cohesion: 0.22
Nodes (10): devDependencies, jest@^30.5.2, nodemon@^3.1.9, supertest@^7.3.2, main, name, private, version (+2 more)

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
Cohesion: 0.17
Nodes (6): DeleteCustomerDialogProps, fetchCustomers(), Customer, CustomerAutocompleteProps, useCustomerLookup(), load()

### Community 53 - "BrandDetailDialog.tsx"
Cohesion: 0.17
Nodes (7): BrandDetailDialog(), BrandDetailDialogProps, DetailItem(), BrandsTable(), BrandsTableProps, formatBrandDate(), formatProductCount()

### Community 54 - "Lifecycle Integrity Test"
Cohesion: 0.22
Nodes (10): cookieHeader(), createApiProduct(), createApiSupplier(), loginAs(), purchasePayload(), randomSuffix(), request, seedAuth() (+2 more)

### Community 55 - "customer.service.ts"
Cohesion: 0.16
Nodes (24): AddCustomerForm(), handleSubmit(), loadCode(), resetForm(), Field(), SectionCard(), SelectShell(), EditCustomerDialog() (+16 more)

### Community 56 - "Auth Api"
Cohesion: 0.14
Nodes (14): Auth API Contract, Auth Identity Model, Invite Role Rules, Auth OpenAPI Contract, Origin And Referer Check, Password Reset Flow, Auth Phase 3 Endpoints, Auth Rate Limits (+6 more)

### Community 57 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, bcryptjs@^2.4.3, cookie-parser@^1.4.7, cors@^2.8.5, express-rate-limit@^8.7.5, jsonwebtoken@^9.0.2, mongoose@^8.9.5, resend@^6.39.0 (+7 more)

### Community 58 - "stock-integrity.test.js"
Cohesion: 0.25
Nodes (7): moveCount(), movementsFor(), productApiPayload(), randomSku(), request, seedProduct(), seedSupplier()

### Community 59 - "upload.middleware.js"
Cohesion: 0.33
Nodes (5): multer@^1.4.5-lts.1, multer, storage, upload, multer

### Community 60 - "BrandAutocomplete.tsx"
Cohesion: 0.19
Nodes (9): BrandAutocomplete(), handleKeyDown(), selectBrand(), BrandAutocompleteProps, DropdownPosition, BRAND_SEARCH_LIMIT, dedupeBrands(), useBrandSearch() (+1 more)

### Community 61 - "customers/utils.ts"
Cohesion: 0.23
Nodes (13): CustomerActionsMenu(), CustomerKpis(), CustomerKpisProps, CustomersTable(), OutstandingCell(), applyCustomerOrderMetrics(), customerMatchesOrder(), findCustomerForOrder() (+5 more)

### Community 63 - "alerts/utils.ts"
Cohesion: 0.14
Nodes (21): AlertMetric, CATEGORY_METRIC_PRIORITY, CATEGORY_VALUES, ENTITY_VALUES, formatCurrency(), formatMetricNumber(), formatMetricValue(), formatPercentage() (+13 more)

### Community 64 - "auth.middleware.js"
Cohesion: 0.31
Nodes (11): businessIdFor(), canManage(), changeRole(), deactivateUser(), listUsers(), authenticate(), getAccessToken(), findActiveSessionBySid() (+3 more)

### Community 65 - "setup-dotenv.test.js"
Cohesion: 0.17
Nodes (9): dotenv@^16.6.1, backendDir, dotenv, envPath, { execFileSync }, fs, path, setupPath (+1 more)

### Community 66 - "app.js"
Cohesion: 0.10
Nodes (18): allowedOrigins, app, cookieParser, cors, express, helmet, mongoose, refreshSessionSchema (+10 more)

### Community 67 - "enforcement.middleware.js"
Cohesion: 0.70
Nodes (4): enforceTenantAuth(), hasValidBusinessContext(), isEnabled(), requireRoleWhenEnforced()

### Community 69 - "Supplier Financials Test"
Cohesion: 0.33
Nodes (10): cookieHeader(), createProduct(), createPurchase(), createSupplier(), item(), loginAs(), purchasePayload(), randomSuffix() (+2 more)

### Community 70 - "NewOrderDialog.tsx"
Cohesion: 0.40
Nodes (3): NewOrderDialog(), NewOrderDialogProps, createEmptyDraftOrder()

### Community 72 - "OrderFormDialog.tsx"
Cohesion: 0.10
Nodes (26): STOCK_UNITS, CustomerAutocomplete(), handleKeyDown(), selectCustomer(), canonicalSalePrice(), EditableItem, emptyItem(), OrderFormDialog() (+18 more)

### Community 73 - "apiFetch"
Cohesion: 0.25
Nodes (18): apiFetch(), isAuthEndpoint(), isBrowser(), isPublicAuthPath(), redirectToExpiredSession(), refreshSession(), save(), assertOk() (+10 more)

### Community 74 - "proxy.ts"
Cohesion: 0.47
Nodes (5): config, hasAuthCookie(), isPublicPath(), proxy(), PUBLIC_PATHS

### Community 75 - "Customer Financials Test"
Cohesion: 0.35
Nodes (9): cookieHeader(), createCustomer(), createProduct(), createSale(), customerPayload(), loginAs(), randomSuffix(), request (+1 more)

### Community 76 - "PurchaseContextCard.tsx"
Cohesion: 0.21
Nodes (10): DateTextInput(), commit(), DateTextInputProps, PurchaseContextCard(), SupplierAutocomplete(), handleKeyDown(), selectSupplier(), SupplierAutocompleteProps (+2 more)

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
Cohesion: 0.11
Nodes (29): formatRs(), DashboardPage(), CriticalLowStock(), DashboardKpis(), Trend(), DashboardQuickActions(), DashboardView(), DataSourceStrip() (+21 more)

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

### Community 86 - "sale-order-cancellation.test.js"
Cohesion: 0.18
Nodes (10): createCustomerRequest(), createProduct(), customerPayload(), randomSuffix(), request, customerSeed(), seedCustomer(), createOrder() (+2 more)

### Community 87 - "Brand"
Cohesion: 0.22
Nodes (4): BrandSelect(), BrandSelectProps, BrandStatusDialogProps, Brand

### Community 91 - "Readme Group"
Cohesion: 0.25
Nodes (8): First Owner Bootstrap Contract, Auth Phase 8 Deferrals, Auth Foundation Phase 2, First Owner Bootstrap, Backend Phase 8 Deferrals, Backend Rollout Flags, Backend StockFlow API, Test Database Guard

### Community 92 - "SupplierPurchaseLedger.tsx"
Cohesion: 0.29
Nodes (9): priceBasisLabel(), exportPurchases(), FILTERS, PurchaseRow(), STATUS_TONES, StatusFilter, SupplierPurchaseLedger(), SupplierPurchaseLedgerProps (+1 more)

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

### Community 97 - "templates.js"
Cohesion: 0.61
Nodes (7): APP_URL(), escapeHtml(), formatDate(), invitationEmail(), layout(), passwordChangedEmail(), passwordResetEmail()

### Community 100 - "PurchasesView"
Cohesion: 0.10
Nodes (16): PurchasesPage(), PurchasesFooter(), PurchasesFooterProps, PurchasesHeader(), PurchasesHeaderProps, PurchasesView(), applyUpdatedPurchase(), handleAction() (+8 more)

### Community 101 - "AppShell"
Cohesion: 0.12
Nodes (16): AppShell(), intelligenceMenu, mainMenu, NavGroup(), NavItem, roleLabel(), SidebarIcon(), sidebarIcons (+8 more)

### Community 102 - "Customers Api"
Cohesion: 0.33
Nodes (6): Customers API Contract, Customer Create Rules, Customer DTO, Customer Ledger Code, Customer Phone Normalization, Customer Update Preservation

### Community 104 - "lifecycle.js"
Cohesion: 0.40
Nodes (4): PURCHASE_FLOW, PURCHASE_STATUSES, SALE_FLOW, SALE_STATUSES

### Community 105 - "CreatePurchaseView"
Cohesion: 0.21
Nodes (19): CreatePurchasePage(), availableStock(), CreatePurchaseView(), addProductRow(), handleBarcodeScan(), handleProductSelect(), handlePurchaseDateChange(), handleRemoveItem() (+11 more)

### Community 107 - "EditOrderDialog.tsx"
Cohesion: 0.40
Nodes (3): EditOrderDialog(), EditOrderDialogProps, draftOrderFromSalesOrder()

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
Cohesion: 0.17
Nodes (12): authFor(), createAuthenticatedUser(), frameOf(), fs, makeRequest(), makeResponse(), mongoose, openStream() (+4 more)

### Community 120 - "AlertsView.tsx"
Cohesion: 0.38
Nodes (7): NotificationsPage(), AlertsHeader(), AlertsList(), AlertsView(), useAlerts(), formatAlertCount(), formatAlertTime()

### Community 121 - "subscribeAlertsStream"
Cohesion: 0.36
Nodes (7): integerOr(), parseFrame(), subscribeAlertsStream(), connect(), notifyClose(), processFrame(), scheduleReconnect()

### Community 123 - "RecordPaymentDialog.tsx"
Cohesion: 0.33
Nodes (3): newPaymentKey(), RecordPaymentDialog(), RecordPaymentDialogProps

### Community 125 - "Window Group"
Cohesion: 1.00
Nodes (3): Three window-control dots depicted in the icon, Window Icon SVG (16x16 gray line-art), Window frame glyph depicted in the icon

### Community 139 - "CreatePurchaseView.tsx"
Cohesion: 0.10
Nodes (15): CreatePurchaseHeader(), CreatePurchaseHeaderProps, PurchaseReceiptsDialogProps, newPaymentKey(), RecordPurchasePaymentDialog(), RecordPurchasePaymentDialogProps, PAYMENT_METHODS, PURCHASE_FORM_STATUSES (+7 more)

## Ambiguous Edges - Review These
- `Movement Deletion Contract` → `Compensating Stock Movement Reversal`  [AMBIGUOUS]
  backend/docs/inventory-api.md · relation: conceptually_related_to
- `Public Business API Decision` → `Brands Enforce Tenant Auth`  [AMBIGUOUS]
  PROJECT_MEMORY.md · relation: conceptually_related_to

## Knowledge Gaps
- **79 isolated node(s):** `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization`, `Customer Update Preservation`, `Supplier Code Generator` (+74 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 753 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **32 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `auth.service.ts`, `CustomerProfile.tsx`, `formatStockWithPieces`, `products/types.ts`, `units.ts`, `CreatePurchaseView.tsx`, `OrdersTable.tsx`, `PurchasesView.tsx`, `Package Group`, `SalesOrdersView.tsx`, `suppliers/types.ts`, `inventory/page.tsx`, `CustomersView.tsx`, `EditCustomerDialog.tsx`, `ProductAutocomplete.tsx`, `Brands View`, `products/types.ts`, `customers/types.ts`, `Brands Utilities`, `brands/index.ts`, `ReceivePurchaseDialog.tsx`, `alerts/index.ts`, `brands/types.ts`, `CustomerAutocompleteProps`, `BrandDetailDialog.tsx`, `customer.service.ts`, `BrandAutocomplete.tsx`, `customers/utils.ts`, `OrderFormDialog.tsx`, `apiFetch`, `PurchaseContextCard.tsx`, `dashboard/types.ts`, `Brand`, `SupplierPurchaseLedger.tsx`, `OrderActionsMenu.tsx`, `AppShell`, `CreatePurchaseView`, `RecordPaymentDialog.tsx`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **What connects `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization` to the rest of the system?**
  _79 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `auth.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `next` connect `dashboard/types.ts` to `auth.service.ts`, `CustomerProfile.tsx`, `customers/types.ts`, `AppShell`, `products/types.ts`, `units.ts`, `apiFetch`, `proxy.ts`, `OrdersTable.tsx`, `PurchasesView.tsx`, `Package Group`, `SalesOrdersView.tsx`, `suppliers/types.ts`, `react`, `Brand`, `CustomersView.tsx`, `BrandAutocomplete.tsx`, `AlertItemCard.tsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `CustomerProfile.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07310126582278481 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Movement Deletion Contract` and `Compensating Stock Movement Reversal`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Public Business API Decision` and `Brands Enforce Tenant Auth`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._