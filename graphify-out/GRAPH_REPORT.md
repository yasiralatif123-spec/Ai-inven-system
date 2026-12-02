# Graph Report - inv_system  (2026-12-02)

## Corpus Check
- 327 files · ~202,387 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .example 1, .ico 1)

## Summary
- 2431 nodes · 6898 edges · 118 communities (107 shown, 11 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 285 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3d5d8167`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- auth.service.ts
- CustomerProfile.tsx
- Purchase Controller
- alert-engine.test.js
- Sale Order Controller
- purchases/utils.ts
- migrate-indexes.js
- alert-engine.test.js
- units.ts
- CreatePurchaseView.tsx
- Sales Orders View
- OrdersTable.tsx
- Product Controller
- PurchasesView.tsx
- Package Group
- formatRs
- auth.routes.js
- financials.js
- supplier.controller.js
- Brand Controller
- inventory/utils.ts
- financials.js
- supplier.service.ts
- products/types.ts
- Supplier Detail Data
- session.service.js
- upload.middleware.js
- Dashboard Utilities
- inventory.controller.js
- EditSupplierDialog.tsx
- Invite Service
- create-owner.js
- profile.ts
- brands/index.ts
- inventory/utils.ts
- backend/package.json
- n8n-auth.test.js
- createBusiness
- Payment Integrity Test
- alert-events.service.js
- migrate-auth-tenancy.js
- SalesOrdersView.tsx
- suppliers/utils.ts
- useAiAssistantChat.ts
- Tsconfig Group
- Units Group
- react
- Password Reset Service
- customer.controller.js
- alerts/utils.ts
- CustomersView.tsx
- opening-balance-payments.test.js
- AlertsProvider.tsx
- dashboard/utils.test.ts
- Lifecycle Integrity Test
- SuppliersView
- Auth Api
- alert.service.ts
- stock-integrity.test.js
- apiFetch
- AlertsList.tsx
- customers/types.ts
- test-db.js
- ReceivePurchaseDialog.tsx
- auth.middleware.js
- phase6b-tenant.test.js
- Customer.js
- subscribeAlertsStream
- inventory/page.tsx
- Supplier Financials Test
- RecordPaymentDialog.tsx
- ProductAutocomplete.tsx
- OrderFormDialog.tsx
- AdjustStockPanel.tsx
- Customer Financials Test
- n8n-auth.middleware.js
- Inventory Api
- Implementation Progress
- Agents Group
- OpeningBalancePaymentSection.tsx
- dashboard/types.ts
- Skill Group
- Sales Orders Api
- Purchases Api
- Tenancy Group
- ai-assistant.test.js
- customers/utils.ts
- suppliers/types.ts
- Readme Group
- OrderFormDialog
- setup-dotenv.test.js
- Project Memory
- Brands Api
- Implementation Progress
- cloudinary
- middlewares.test.js
- helmet
- scripts
- AppShell
- Customers Api
- backend/package.json
- CreatePurchaseView
- proxy.ts
- lifecycle.js
- Suppliers Api
- Project Memory
- Agents Group
- Implementation Progress
- alert-stream.test.js
- Window Group
- Globe Group
- Next Group
- Project Memory
- File Group
- Vercel Group
- Readme Group
- Project Memory

## God Nodes (most connected - your core abstractions)
1. `react` - 80 edges
2. `apiFetch()` - 70 edges
3. `mongoose` - 38 edges
4. `SalesOrdersView()` - 37 edges
5. `AppShell()` - 37 edges
6. `CreatePurchaseView()` - 37 edges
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

## Communities (118 total, 11 thin omitted)

### Community 0 - "auth.service.ts"
Cohesion: 0.06
Nodes (45): ForgotPasswordPage(), metadata, inter, jetbrainsMono, metadata, RootLayout(), LoginPage(), metadata (+37 more)

### Community 1 - "CustomerProfile.tsx"
Cohesion: 0.08
Nodes (54): priceBasisLabel(), SupplierProfilePage(), CustomerInvoices(), CustomerInvoicesProps, CustomerOrdersLedger(), CustomerOrdersLedgerProps, exportOrders(), FILTERS (+46 more)

### Community 2 - "Purchase Controller"
Cohesion: 0.12
Nodes (48): applyStockReceipt(), basePurchasePrice(), buildPurchaseChanges(), clamp(), cleanString(), ConflictError, createPurchase(), createReceiptEntry() (+40 more)

### Community 3 - "alert-engine.test.js"
Cohesion: 0.07
Nodes (30): authTokenSchema, mongoose, customerSchema, mongoose, mongoose, paymentRecordSchema, paymentRecordsField, mongoose (+22 more)

### Community 4 - "Sale Order Controller"
Cohesion: 0.15
Nodes (40): applyStockAdjustments(), buildOrderChanges(), clamp(), cleanString(), ConflictError, createSaleOrder(), customerIdOf(), deleteSaleOrder() (+32 more)

### Community 5 - "purchases/utils.ts"
Cohesion: 0.33
Nodes (11): handlePurchaseDateChange(), addDays(), calculateLineTotal(), calculatePurchaseTotals(), effectiveLineUnitPrice(), hubKeyFromString(), lineSubtotal(), matchesDateRange() (+3 more)

### Community 6 - "migrate-indexes.js"
Cohesion: 0.20
Nodes (16): ALERT_INDEXES, databaseNameFromUri(), findCompoundUniqueIndex(), findOldGlobalUniqueIndex(), getIndexes(), main(), mongoose, parseArgs() (+8 more)

### Community 7 - "alert-engine.test.js"
Cohesion: 0.12
Nodes (30): alertQuerySchema, listAlertsHandler(), { z }, express, router, compareAlerts(), dedupeKey(), listAlerts() (+22 more)

### Community 8 - "units.ts"
Cohesion: 0.06
Nodes (61): CANONICAL_PRICE_DECIMALS, convertPrice(), fromBasePieces(), normalizeUnit(), parseMoneyInput(), PIECES_PER_UNIT, priceForUnit(), pricePerPiece() (+53 more)

### Community 9 - "CreatePurchaseView.tsx"
Cohesion: 0.19
Nodes (14): CreatePurchaseHeader(), CreatePurchaseHeaderProps, PurchasePreviewDialogProps, PurchaseSummaryCardProps, PAYMENT_METHODS, PURCHASE_FORM_STATUSES, PurchaseAmountView, CreatePurchasePayload (+6 more)

### Community 10 - "Sales Orders View"
Cohesion: 0.21
Nodes (19): SalesOrdersView(), handleCancelConfirm(), handleCreateOrder(), handleDeleteOrder(), handleRecordPayment(), handleUpdateOrder(), loadData(), advanceSaleOrderStatus() (+11 more)

### Community 11 - "OrdersTable.tsx"
Cohesion: 0.14
Nodes (15): RecentOrders(), RecentOrdersProps, CancelOrderDialog(), CancelOrderDialogProps, DeleteOrderDialog(), DeleteOrderDialogProps, OrderActionsMenu(), OrderActionsMenuProps (+7 more)

### Community 12 - "Product Controller"
Cohesion: 0.17
Nodes (25): ensureCloudinaryConfigured(), getCloudinaryConfig(), buildProductMovement(), ConflictError, createProduct(), deleteProduct(), destroyCloudinaryImage(), findOwnedProduct() (+17 more)

### Community 13 - "PurchasesView.tsx"
Cohesion: 0.09
Nodes (29): DeletePurchaseDialog(), DeletePurchaseDialogProps, ACTIONS, PurchaseActionsMenu(), PurchaseActionsMenuProps, PurchasesFooter(), PurchasesFooterProps, PurchasesHeader() (+21 more)

### Community 14 - "Package Group"
Cohesion: 0.07
Nodes (34): eslintConfig, dependencies, next@16.4.6, react@19.3.0, react-dom@19.3.0, devDependencies, eslint@^9, eslint-config-next@16.4.6 (+26 more)

### Community 15 - "formatRs"
Cohesion: 0.16
Nodes (20): DateTextInput(), commit(), DateTextInputProps, PurchaseContextCard(), PurchaseContextCardProps, PurchaseDetailDialog(), PurchaseDetailDialogProps, PurchasePreviewDialog() (+12 more)

### Community 16 - "auth.routes.js"
Cohesion: 0.13
Nodes (22): aiAssistantLimiter, clientIp(), createLimiter(), forgotPasswordLimiter, inviteValidateLimiter, loginLimiter, optionsFor(), { rateLimit, ipKeyGenerator } (+14 more)

### Community 17 - "financials.js"
Cohesion: 0.23
Nodes (18): evaluateCustomerCreditLimit(), nonNegativeMoney(), aggregateCustomerFinancials(), aggregateSupplierFinancials(), deriveCustomerFinancialSummary(), deriveSupplierFinancialSummary(), mongoose, nonNegativeMoney() (+10 more)

### Community 18 - "supplier.controller.js"
Cohesion: 0.16
Nodes (28): buildSupplierChanges(), cleanString(), createSupplier(), deleteSupplier(), findOwnedSupplier(), generateSupplierCode(), getNextSupplierCode(), getSupplierByCode() (+20 more)

### Community 19 - "Brand Controller"
Cohesion: 0.21
Nodes (24): cleanString(), ConflictError, createBrand(), escapeRegex(), findOwnedBrand(), getBrandById(), handleControllerError(), isTenantEnforced() (+16 more)

### Community 20 - "inventory/utils.ts"
Cohesion: 0.18
Nodes (16): InventoryKpis(), InventoryKpisProps, StockStatus, deriveStockStatus(), formatCompactRs(), formatMovementTime(), formatNumber(), formatRs() (+8 more)

### Community 21 - "financials.js"
Cohesion: 0.16
Nodes (26): cleanString(), OpeningBalancePaymentConflictError, OpeningBalancePaymentNotFoundError, OpeningBalancePaymentValidationError, recordOpeningBalancePayment(), scopedFilter(), buildLegacyBalancePayment(), buildPaymentLabel() (+18 more)

### Community 22 - "supplier.service.ts"
Cohesion: 0.20
Nodes (21): AddSupplierForm(), handleSubmit(), loadCode(), resetForm(), save(), load(), assertOk(), createSupplier() (+13 more)

### Community 23 - "products/types.ts"
Cohesion: 0.25
Nodes (11): AdjustStockPayload, AdjustStockResult, DeleteStockMovementResult, fetchInventoryProducts(), readJson(), Product, usePurchaseLookups(), loadProducts() (+3 more)

### Community 24 - "Supplier Detail Data"
Cohesion: 0.12
Nodes (24): DOT_CLASSES, SupplierActivityTimelineProps, MasterProfileRow, Purchase, PurchaseDelivery, PurchaseLine, PurchaseStatus, SupplierFinancials (+16 more)

### Community 25 - "session.service.js"
Cohesion: 0.17
Nodes (25): bcrypt, clearAuthCookies(), cookieOptions(), DUMMY_PASSWORD_HASH, login(), logout(), me(), refresh() (+17 more)

### Community 26 - "upload.middleware.js"
Cohesion: 0.33
Nodes (5): multer@^1.4.5-lts.1, multer, storage, upload, multer

### Community 27 - "Dashboard Utilities"
Cohesion: 0.19
Nodes (25): fetchDashboardSnapshot(), PERIODS, ActivitySeed, addDays(), collectLowStockRows(), getActivityItems(), getDashboardKpis(), getLowStockRows() (+17 more)

### Community 28 - "inventory.controller.js"
Cohesion: 0.16
Nodes (21): adjustStock(), cleanString(), ConflictError, deleteStockMovement(), findOwnedMovement(), getMovements(), handleControllerError(), isTenantEnforced() (+13 more)

### Community 29 - "EditSupplierDialog.tsx"
Cohesion: 0.10
Nodes (22): EMPTY_FORM, Field(), FieldProps, SectionCard(), EditSupplierDialog(), handleOpeningBalancePayment(), handleSubmit(), EditSupplierDialogProps (+14 more)

### Community 30 - "Invite Service"
Cohesion: 0.17
Nodes (19): acceptInvite(), bcrypt, businessIdFor(), createInvite(), listInvites(), revokeInvite(), validateInvite(), normalizeEmail() (+11 more)

### Community 31 - "create-owner.js"
Cohesion: 0.17
Nodes (12): bcrypt, main(), mongoose, normalizeEmail(), parseArgs(), path, runCreateOwner(), slugify() (+4 more)

### Community 32 - "profile.ts"
Cohesion: 0.14
Nodes (22): CustomerAccountDossier(), CustomerAccountDossierProps, DetailRow(), TONE_CLASSES, CustomerNotes(), CustomerNotesProps, TONE_CLASSES, CustomerProfileSummary() (+14 more)

### Community 33 - "brands/index.ts"
Cohesion: 0.06
Nodes (69): BrandAutocomplete(), handleKeyDown(), selectBrand(), BrandAutocompleteProps, DropdownPosition, BrandDetailDialog(), BrandDetailDialogProps, DetailItem() (+61 more)

### Community 34 - "inventory/utils.ts"
Cohesion: 0.11
Nodes (21): AdjustStockPanelProps, Direction, FILTERS, MOVEMENT_BADGE_CLASS, MOVEMENT_ROW_CLASS, MovementFilter, MovementsLedgerProps, SEVERITY_ORDER (+13 more)

### Community 35 - "backend/package.json"
Cohesion: 0.13
Nodes (15): dependencies, bcryptjs@^2.4.3, cookie-parser@^1.4.7, cors@^2.8.5, express-rate-limit@^8.7.5, jsonwebtoken@^9.0.2, mongoose@^8.9.5, resend@^6.39.0 (+7 more)

### Community 36 - "n8n-auth.test.js"
Cohesion: 0.18
Nodes (5): mongoose, productSchema, cookieHeader(), loginAs(), request

### Community 37 - "createBusiness"
Cohesion: 0.10
Nodes (29): allowedOrigins, app, cookieParser, cors, express, helmet, errorHandler(), cookieHeader() (+21 more)

### Community 38 - "Payment Integrity Test"
Cohesion: 0.18
Nodes (15): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), customerPayload(), loginAs() (+7 more)

### Community 39 - "alert-events.service.js"
Cohesion: 0.07
Nodes (46): isPlaceholder(), REQUIRED_SECRETS, validateAuthEnv(), alertsStreamHandler(), http, path, startServer(), accessTokenExpiresAtMs() (+38 more)

### Community 40 - "migrate-auth-tenancy.js"
Cohesion: 0.27
Nodes (12): applyBackfill(), collectCounts(), databaseNameFromUri(), main(), missingBusinessIdFilter(), mongoose, parseArgs(), path (+4 more)

### Community 41 - "SalesOrdersView.tsx"
Cohesion: 0.20
Nodes (17): SalesFilters(), SalesFiltersProps, STATUS_TABS, SalesOrdersHeader(), SalesOrdersHeaderProps, DateFilter, DateGroup, DraftOrderInput (+9 more)

### Community 42 - "suppliers/utils.ts"
Cohesion: 0.21
Nodes (11): SupplierActionsMenu(), SupplierActionsMenuProps, PAGE_SIZES, SuppliersFooter(), SuppliersFooterProps, PayableCell(), SuppliersTable(), SuppliersTableProps (+3 more)

### Community 43 - "useAiAssistantChat.ts"
Cohesion: 0.20
Nodes (12): AiAssistantDrawer(), AiAssistantDrawerProps, createMessage(), INITIAL_MESSAGES, useAiAssistantChat(), assertOk(), readJson(), sendAssistantMessage() (+4 more)

### Community 44 - "Tsconfig Group"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 45 - "Units Group"
Cohesion: 0.18
Nodes (25): canonicalPriceFromBody(), resolvePricing(), orderedBaseQuantityOf(), receivedBaseQuantityOf(), receivingProgress(), assertPositiveQuantity(), CANONICAL_UNITS, cleanString() (+17 more)

### Community 46 - "react"
Cohesion: 0.21
Nodes (13): formatStockWithPieces(), DropdownPosition, ProductPicker(), handleKeyDown(), selectProduct(), ProductPickerProps, PurchaseItemsTable(), PurchaseItemsTableProps (+5 more)

### Community 47 - "Password Reset Service"
Cohesion: 0.18
Nodes (20): bcrypt, forgotPassword(), resetPassword(), APP_URL(), escapeHtml(), formatDate(), invitationEmail(), layout() (+12 more)

### Community 48 - "customer.controller.js"
Cohesion: 0.14
Nodes (31): buildCustomerChanges(), CITIES, cleanString(), createCustomer(), CUSTOMER_TYPES, customerResponse(), deleteCustomer(), financialBusinessId() (+23 more)

### Community 49 - "alerts/utils.ts"
Cohesion: 0.09
Nodes (40): AlertItemCard(), ACTION_LABELS, CATEGORY_ICONS, CATEGORY_LABELS, CURRENCY_METRIC_KEYS, DATE_METRIC_KEYS, ENTITY_LABELS, METRIC_LABELS (+32 more)

### Community 50 - "CustomersView.tsx"
Cohesion: 0.08
Nodes (32): CustomerActionsMenu(), CustomerActionsMenuProps, CustomerFilters(), CustomerKpis(), CustomerKpisProps, CustomersFooter(), CustomersFooterProps, CustomersHeader() (+24 more)

### Community 51 - "opening-balance-payments.test.js"
Cohesion: 0.36
Nodes (11): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), loginAs(), payCustomer() (+3 more)

### Community 52 - "AlertsProvider.tsx"
Cohesion: 0.29
Nodes (8): AlertsContext, AlertsContextValue, AlertsProvider(), emptyStreamState(), instanceFromEventId(), StreamState, useAlerts(), useAuthContext()

### Community 53 - "dashboard/utils.test.ts"
Cohesion: 0.16
Nodes (14): CUSTOM_PERIOD_PRIOR, LAST_YEAR, NOW, priced(), SEVEN_DAYS_AGO, TODAY, YESTERDAY, filterOrders() (+6 more)

### Community 54 - "Lifecycle Integrity Test"
Cohesion: 0.22
Nodes (10): cookieHeader(), createApiProduct(), createApiSupplier(), loginAs(), purchasePayload(), randomSuffix(), request, seedAuth() (+2 more)

### Community 55 - "SuppliersView"
Cohesion: 0.14
Nodes (14): SuppliersView(), applySupplierList(), confirmSupplierDelete(), handleExport(), handleSupplierSaved(), load(), SupplierFilters, SupplierStatus (+6 more)

### Community 56 - "Auth Api"
Cohesion: 0.14
Nodes (14): Auth API Contract, Auth Identity Model, Invite Role Rules, Auth OpenAPI Contract, Origin And Referer Check, Password Reset Flow, Auth Phase 3 Endpoints, Auth Rate Limits (+6 more)

### Community 57 - "alert.service.ts"
Cohesion: 0.19
Nodes (17): load(), assertOk(), fetchAlerts(), JsonObject, numberOr(), ParsedFrame, readJson(), AlertCategory (+9 more)

### Community 58 - "stock-integrity.test.js"
Cohesion: 0.25
Nodes (7): moveCount(), movementsFor(), productApiPayload(), randomSku(), request, seedProduct(), seedSupplier()

### Community 59 - "apiFetch"
Cohesion: 0.15
Nodes (30): apiFetch(), isAuthEndpoint(), isBrowser(), isPublicAuthPath(), redirectToExpiredSession(), refreshSession(), save(), PurchasesView() (+22 more)

### Community 60 - "AlertsList.tsx"
Cohesion: 0.42
Nodes (6): NotificationsPage(), AlertsHeader(), AlertsList(), AlertsView(), formatAlertCount(), formatAlertTime()

### Community 61 - "customers/types.ts"
Cohesion: 0.09
Nodes (53): AddCustomerForm(), handleSubmit(), loadCode(), resetForm(), EMPTY_FORM, Field(), SectionCard(), SelectShell() (+45 more)

### Community 62 - "test-db.js"
Cohesion: 0.11
Nodes (25): businessSchema, mongoose, mongoose, userSchema, bcrypt, bcrypt, clearTestDB(), connectTestDB() (+17 more)

### Community 63 - "ReceivePurchaseDialog.tsx"
Cohesion: 0.31
Nodes (8): initialValues(), itemKey(), ReceivedValues, ReceivePurchaseDialog(), handleSubmit(), receiveAll(), ReceivePurchaseDialogProps, PurchaseReceiveInput

### Community 64 - "auth.middleware.js"
Cohesion: 0.31
Nodes (11): businessIdFor(), canManage(), changeRole(), deactivateUser(), listUsers(), authenticate(), getAccessToken(), findActiveSessionBySid() (+3 more)

### Community 65 - "phase6b-tenant.test.js"
Cohesion: 0.46
Nodes (7): cookieHeader(), createCustomer(), createProduct(), createSupplier(), loginAs(), request, seed()

### Community 66 - "Customer.js"
Cohesion: 0.11
Nodes (17): mongoose, stockMovementSchema, createCustomerRequest(), createProduct(), customerPayload(), randomSuffix(), request, customerSeed() (+9 more)

### Community 67 - "subscribeAlertsStream"
Cohesion: 0.36
Nodes (7): integerOr(), parseFrame(), subscribeAlertsStream(), connect(), notifyClose(), processFrame(), scheduleReconnect()

### Community 68 - "inventory/page.tsx"
Cohesion: 0.14
Nodes (17): InventoryEmptyState(), InventoryEmptyStateProps, MovementsLedger(), StockTable(), InventoryPage(), handleAdjusted(), handleDeleteMovement(), load() (+9 more)

### Community 69 - "Supplier Financials Test"
Cohesion: 0.33
Nodes (10): cookieHeader(), createProduct(), createPurchase(), createSupplier(), item(), loginAs(), purchasePayload(), randomSuffix() (+2 more)

### Community 70 - "RecordPaymentDialog.tsx"
Cohesion: 0.16
Nodes (13): newPaymentKey(), RecordPaymentDialog(), RecordPaymentDialogProps, SalesKpis(), SalesKpisProps, handleExport(), downloadCsv(), escapeCsv() (+5 more)

### Community 71 - "ProductAutocomplete.tsx"
Cohesion: 0.32
Nodes (6): DropdownPosition, formatPrice(), ProductAutocomplete(), handleKeyDown(), selectProduct(), ProductAutocompleteProps

### Community 72 - "OrderFormDialog.tsx"
Cohesion: 0.17
Nodes (15): CustomerAutocomplete(), handleKeyDown(), selectCustomer(), EditableItem, emptyItem(), addItem(), OrderFormDialogProps, DATE_OPTIONS (+7 more)

### Community 73 - "AdjustStockPanel.tsx"
Cohesion: 0.36
Nodes (9): AdjustStockPanel(), changeDirection(), changeQuantity(), changeUnit(), clampQuantity(), handleSubmit(), stepQuantity(), adjustStock() (+1 more)

### Community 75 - "Customer Financials Test"
Cohesion: 0.35
Nodes (9): cookieHeader(), createCustomer(), createProduct(), createSale(), customerPayload(), loginAs(), randomSuffix(), request (+1 more)

### Community 76 - "n8n-auth.middleware.js"
Cohesion: 0.31
Nodes (11): enforceTenantAuth(), hasValidBusinessContext(), isEnabled(), requireRoleWhenEnforced(), authenticateN8nService(), crypto, enforceTenantAuthOrN8n(), getProvidedSecret() (+3 more)

### Community 77 - "Inventory Api"
Cohesion: 0.20
Nodes (10): Adjust Stock Endpoint, Inventory API Contract, Movement Flavor Breakdown, Movement Deletion Contract, Stock Movement Ledger, Movement Party Name Snapshot, Compensating Stock Movement Reversal, Immutable Stock Movements (+2 more)

### Community 78 - "Implementation Progress"
Cohesion: 0.20
Nodes (9): Purchase Standalone Compensation, Centralized Financial Recalculation, Standalone Compensation Rollback, Opening Balance Immutability, Phase 1 Customer And Supplier Financial Records, roundMoney Helper, runWithSession Helper, Serialized Recomputation Queue (+1 more)

### Community 79 - "Agents Group"
Cohesion: 0.20
Nodes (8): Cloudinary Upload Requirements, Feature Based Architecture, Next.js Breaking Changes Notice, Frontend Agent Rules, API Service Layer Rules, State Management Priority, TypeScript Rules, Cloudinary Configuration

### Community 80 - "OpeningBalancePaymentSection.tsx"
Cohesion: 0.23
Nodes (10): OPENING_BALANCE_PAYMENT_METHODS, formatDate(), formatRs(), newPaymentKey(), OpeningBalancePaymentSection(), handleSubmit(), OpeningBalancePaymentSectionProps, OpeningBalancePaymentInput (+2 more)

### Community 81 - "dashboard/types.ts"
Cohesion: 0.14
Nodes (23): DashboardPage(), CriticalLowStock(), DashboardQuickActions(), DashboardView(), DataSourceStrip(), ICON, OperationalActivity(), TONE_CLASS (+15 more)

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

### Community 87 - "ai-assistant.test.js"
Cohesion: 0.12
Nodes (26): express@^4.21.2, chatWithAssistant(), validate(), express, router, AiAssistantServiceError, buildPayload(), extractAssistantPayload() (+18 more)

### Community 88 - "customers/utils.ts"
Cohesion: 0.36
Nodes (7): useCustomerProfile(), load(), applyCustomerOrderMetrics(), customerMatchesOrder(), findCustomerForOrder(), phoneDigits(), handleOpenCustomer()

### Community 89 - "suppliers/types.ts"
Cohesion: 0.13
Nodes (22): DeleteSupplierDialog(), DeleteSupplierDialogProps, PAYABLE_TABS, SupplierFilters(), SupplierFiltersProps, SupplierKpis(), SupplierKpisProps, SuppliersHeader() (+14 more)

### Community 91 - "Readme Group"
Cohesion: 0.25
Nodes (8): First Owner Bootstrap Contract, Auth Phase 8 Deferrals, Auth Foundation Phase 2, First Owner Bootstrap, Backend Phase 8 Deferrals, Backend Rollout Flags, Backend StockFlow API, Test Database Guard

### Community 92 - "OrderFormDialog"
Cohesion: 0.16
Nodes (16): status(), EditOrderDialog(), EditOrderDialogProps, NewOrderDialog(), NewOrderDialogProps, canonicalSalePrice(), OrderFormDialog(), applyExactProductMatch() (+8 more)

### Community 93 - "setup-dotenv.test.js"
Cohesion: 0.17
Nodes (9): dotenv@^16.6.1, backendDir, dotenv, envPath, { execFileSync }, fs, path, setupPath (+1 more)

### Community 94 - "Project Memory"
Cohesion: 0.25
Nodes (7): Products And Inventory Under app, Auth And Tenancy State, Verified Current State Snapshot, Known Bugs Issues And Risks, Business Models Overview, Stale Documentation Risk, StockFlow Tech Stack

### Community 95 - "Brands Api"
Cohesion: 0.29
Nodes (7): Brand DTO, Brands API Contract, Cross Business Brand Returns 404, Brands Enforce Tenant Auth, Brand Product Relationship, Brand Search And Pagination, Phase 6A Product And Inventory Enforcement

### Community 96 - "Implementation Progress"
Cohesion: 0.29
Nodes (6): Sale Order Endpoints, Sale Payment Stock Invariance, Conditional Atomic Payment Updates, Legacy Paid Balance Migration, Embedded Payment Record Schema, Phase 2 Internal Payment Accounting

### Community 98 - "middlewares.test.js"
Cohesion: 0.25
Nodes (9): requireRole(), allowedOrigins(), checkOrigin(), requestOrigin(), UNSAFE_METHODS, express, { ipKeyGenerator }, request (+1 more)

### Community 100 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, create-owner, dev, migrate:auth-tenancy, migrate:indexes, start, test, test:watch

### Community 101 - "AppShell"
Cohesion: 0.13
Nodes (18): BrandsPage(), AppShell(), intelligenceMenu, mainMenu, NavGroup(), NavItem, roleLabel(), SidebarIcon() (+10 more)

### Community 102 - "Customers Api"
Cohesion: 0.33
Nodes (6): Customers API Contract, Customer Create Rules, Customer DTO, Customer Ledger Code, Customer Phone Normalization, Customer Update Preservation

### Community 104 - "backend/package.json"
Cohesion: 0.22
Nodes (10): devDependencies, jest@^30.5.2, nodemon@^3.1.9, supertest@^7.3.2, main, name, private, version (+2 more)

### Community 105 - "CreatePurchaseView"
Cohesion: 0.30
Nodes (15): availableStock(), CreatePurchaseView(), addProductRow(), handleBarcodeScan(), handleProductSelect(), handleRemoveItem(), handleSupplierQueryChange(), handleSupplierSelect() (+7 more)

### Community 106 - "proxy.ts"
Cohesion: 0.47
Nodes (5): config, hasAuthCookie(), isPublicPath(), proxy(), PUBLIC_PATHS

### Community 107 - "lifecycle.js"
Cohesion: 0.40
Nodes (4): PURCHASE_FLOW, PURCHASE_STATUSES, SALE_FLOW, SALE_STATUSES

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
Cohesion: 0.13
Nodes (14): mongoose, refreshSessionSchema, authFor(), createAuthenticatedUser(), frameOf(), fs, makeRequest(), makeResponse() (+6 more)

### Community 125 - "Window Group"
Cohesion: 1.00
Nodes (3): Three window-control dots depicted in the icon, Window Icon SVG (16x16 gray line-art), Window frame glyph depicted in the icon

## Ambiguous Edges - Review These
- `Movement Deletion Contract` → `Compensating Stock Movement Reversal`  [AMBIGUOUS]
  backend/docs/inventory-api.md · relation: conceptually_related_to
- `Public Business API Decision` → `Brands Enforce Tenant Auth`  [AMBIGUOUS]
  PROJECT_MEMORY.md · relation: conceptually_related_to

## Knowledge Gaps
- **79 isolated node(s):** `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization`, `Customer Update Preservation`, `Supplier Code Generator` (+74 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 645 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `handleSubmit()` connect `OrderFormDialog` to `units.ts`?**
  _High betweenness centrality (0.412) - this node is a cross-community bridge._
- **What connects `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization` to the rest of the system?**
  _79 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `auth.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06201923076923077 - nodes in this community are weakly interconnected._
- **Why does `status()` connect `OrderFormDialog` to `alert-engine.test.js`?**
  _High betweenness centrality (0.412) - this node is a cross-community bridge._
- **Should `CustomerProfile.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08076923076923077 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Movement Deletion Contract` and `Compensating Stock Movement Reversal`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Public Business API Decision` and `Brands Enforce Tenant Auth`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._