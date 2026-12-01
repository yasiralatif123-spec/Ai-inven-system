# Graph Report - inv_system  (2026-12-01)

## Corpus Check
- 319 files · ~197,421 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .example 1, .ico 1)

## Summary
- 2370 nodes · 6729 edges · 111 communities (102 shown, 9 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 274 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8a2670c6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- auth.service.ts
- SupplierDetailPage.tsx
- Purchase Controller
- test-db.js
- Sale Order Controller
- purchases/utils.ts
- EditCustomerDialog
- alert-engine.test.js
- units.ts
- migrate-auth-tenancy.js
- Sales Orders View
- OrdersTable.tsx
- Product Controller
- PurchasesView.tsx
- Package Group
- formatRs
- auth.routes.js
- react
- supplier.controller.js
- Brand Controller
- SuppliersView
- financials.js
- supplier.service.ts
- inventory.service.ts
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
- inventory/utils.ts
- backend/package.json
- customers/types.ts
- auth.js
- Payment Integrity Test
- alert-events.service.js
- financials.js
- SalesOrdersView.tsx
- SuppliersTable.tsx
- useAiAssistantChat.ts
- Tsconfig Group
- Units Group
- ReceivePurchaseDialog.tsx
- Password Reset Service
- customer.controller.js
- alerts/utils.ts
- createBusiness
- opening-balance-payments.test.js
- EditSupplierDialog.tsx
- AddSupplierForm
- Lifecycle Integrity Test
- customer.service.ts
- Auth Api
- alert.service.ts
- stock-integrity.test.js
- apiFetch
- AlertsView.tsx
- customers/utils.ts
- clearTestDB
- useAuthContext
- auth.middleware.js
- phase6b-tenant.test.js
- app.js
- subscribeAlertsStream
- fetchCustomer
- Supplier Financials Test
- sales-orders/types.ts
- CustomerProfile
- OrderFormDialog
- PurchasesView
- RecordPaymentDialog.tsx
- Customer Financials Test
- SupplierPurchaseLedger.tsx
- Inventory Api
- Implementation Progress
- Agents Group
- app.js
- dashboard/types.ts
- Skill Group
- Sales Orders Api
- Purchases Api
- Tenancy Group
- templates.js
- proxy.ts
- suppliers/types.ts
- Readme Group
- Project Memory
- Brands Api
- Implementation Progress
- AppShell
- Customers Api
- CreatePurchaseView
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
- CreatePurchaseView.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 80 edges
2. `apiFetch()` - 70 edges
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

## Communities (111 total, 9 thin omitted)

### Community 0 - "auth.service.ts"
Cohesion: 0.07
Nodes (41): ForgotPasswordPage(), metadata, inter, jetbrainsMono, metadata, RootLayout(), metadata, RegisterPage() (+33 more)

### Community 1 - "SupplierDetailPage.tsx"
Cohesion: 0.13
Nodes (24): SupplierProfilePage(), BADGE_TONES, METRIC_SURFACES, PROFILE_BUTTON_DANGER_ICON, PROFILE_BUTTON_PRIMARY, PROFILE_BUTTON_QUIET, PROFILE_METRIC_GRID, ProfileBadge() (+16 more)

### Community 2 - "Purchase Controller"
Cohesion: 0.13
Nodes (50): applyStockReceipt(), basePurchasePrice(), buildPurchaseChanges(), clamp(), cleanString(), ConflictError, createPurchase(), createReceiptEntry() (+42 more)

### Community 3 - "test-db.js"
Cohesion: 0.27
Nodes (10): connectTestDB(), databaseNameFromUri(), mongoose, redactUri(), resolveTestDatabase(), bcrypt, cookieHeader(), loginAs() (+2 more)

### Community 4 - "Sale Order Controller"
Cohesion: 0.12
Nodes (46): applyStockAdjustments(), buildOrderChanges(), clamp(), cleanString(), ConflictError, createSaleOrder(), customerIdOf(), deleteSaleOrder() (+38 more)

### Community 5 - "purchases/utils.ts"
Cohesion: 0.19
Nodes (19): PurchaseDetailDialog(), PurchaseDetailDialogProps, PurchasePreviewDialogProps, PurchaseReceiptsDialog(), PurchaseReceiptsDialogProps, PurchaseLineItem, calculateLineTotal(), calculatePurchaseTotals() (+11 more)

### Community 6 - "EditCustomerDialog"
Cohesion: 0.14
Nodes (22): AddCustomerForm(), handleSubmit(), loadCode(), resetForm(), Field(), SectionCard(), SelectShell(), EditCustomerDialog() (+14 more)

### Community 7 - "alert-engine.test.js"
Cohesion: 0.08
Nodes (39): alertQuerySchema, listAlertsHandler(), { z }, express, router, compareAlerts(), dedupeKey(), listAlerts() (+31 more)

### Community 8 - "units.ts"
Cohesion: 0.08
Nodes (44): CANONICAL_PRICE_DECIMALS, convertPrice(), normalizeUnit(), PIECES_PER_UNIT, priceForUnit(), pricePerPiece(), roundCanonicalPrice(), roundMoney() (+36 more)

### Community 9 - "migrate-auth-tenancy.js"
Cohesion: 0.07
Nodes (35): applyBackfill(), collectCounts(), databaseNameFromUri(), main(), missingBusinessIdFilter(), mongoose, parseArgs(), path (+27 more)

### Community 10 - "Sales Orders View"
Cohesion: 0.17
Nodes (21): SalesOrdersPage(), SalesOrdersView(), handleCancelConfirm(), handleCreateOrder(), handleDeleteOrder(), handleRecordPayment(), handleUpdateOrder(), loadData() (+13 more)

### Community 11 - "OrdersTable.tsx"
Cohesion: 0.15
Nodes (13): CancelOrderDialog(), CancelOrderDialogProps, DeleteOrderDialog(), DeleteOrderDialogProps, OrderActionsMenu(), OrderActionsMenuProps, itemLabel(), OrdersTable() (+5 more)

### Community 12 - "Product Controller"
Cohesion: 0.16
Nodes (27): ensureCloudinaryConfigured(), getCloudinaryConfig(), buildProductMovement(), canonicalPriceFromBody(), ConflictError, createProduct(), deleteProduct(), destroyCloudinaryImage() (+19 more)

### Community 13 - "PurchasesView.tsx"
Cohesion: 0.12
Nodes (25): ACTIONS, PurchaseActionsMenu(), PurchaseActionsMenuProps, PurchasesFooter(), PurchasesFooterProps, PurchasesHeader(), PurchasesHeaderProps, PurchasesSummary() (+17 more)

### Community 14 - "Package Group"
Cohesion: 0.10
Nodes (26): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.4.6, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/node@^20, @types/react@^19 (+18 more)

### Community 15 - "formatRs"
Cohesion: 0.19
Nodes (15): DateTextInput(), commit(), DateTextInputProps, DeletePurchaseDialog(), DeletePurchaseDialogProps, PurchaseContextCard(), PurchaseContextCardProps, SupplierAutocomplete() (+7 more)

### Community 16 - "auth.routes.js"
Cohesion: 0.09
Nodes (30): requireRole(), allowedOrigins(), checkOrigin(), requestOrigin(), UNSAFE_METHODS, clientIp(), createLimiter(), forgotPasswordLimiter (+22 more)

### Community 17 - "react"
Cohesion: 0.08
Nodes (40): formatStockWithPieces(), fromBasePieces(), parseMoneyInput(), DetailItem(), Flag(), ProductDetailModal(), handleDelete(), ProductDetailModalProps (+32 more)

### Community 18 - "supplier.controller.js"
Cohesion: 0.12
Nodes (32): buildSupplierChanges(), cleanString(), createSupplier(), deleteSupplier(), findOwnedSupplier(), generateSupplierCode(), getNextSupplierCode(), getSupplierByCode() (+24 more)

### Community 19 - "Brand Controller"
Cohesion: 0.19
Nodes (25): cleanString(), ConflictError, createBrand(), escapeRegex(), findOwnedBrand(), getBrandById(), handleControllerError(), isTenantEnforced() (+17 more)

### Community 20 - "SuppliersView"
Cohesion: 0.11
Nodes (15): PAGE_SIZES, SuppliersFooter(), SuppliersFooterProps, SuppliersHeader(), SuppliersHeaderProps, SuppliersView(), applySupplierList(), confirmSupplierDelete() (+7 more)

### Community 21 - "financials.js"
Cohesion: 0.16
Nodes (27): cleanString(), OpeningBalancePaymentConflictError, OpeningBalancePaymentNotFoundError, OpeningBalancePaymentValidationError, recordOpeningBalancePayment(), scopedFilter(), buildLegacyBalancePayment(), buildPaymentLabel() (+19 more)

### Community 22 - "supplier.service.ts"
Cohesion: 0.38
Nodes (13): load(), assertOk(), createSupplier(), deleteSupplier(), fetchSupplier(), fetchSuppliers(), formatDate(), readJson() (+5 more)

### Community 23 - "inventory.service.ts"
Cohesion: 0.13
Nodes (22): AdjustStockPanel(), changeDirection(), changeQuantity(), changeUnit(), clampQuantity(), handleSubmit(), stepQuantity(), load() (+14 more)

### Community 24 - "Supplier Detail Data"
Cohesion: 0.12
Nodes (24): DOT_CLASSES, SupplierActivityTimelineProps, MasterProfileRow, Purchase, PurchaseDelivery, PurchaseLine, PurchaseStatus, SupplierFinancials (+16 more)

### Community 25 - "session.service.js"
Cohesion: 0.16
Nodes (26): bcrypt, clearAuthCookies(), cookieOptions(), DUMMY_PASSWORD_HASH, login(), logout(), me(), refresh() (+18 more)

### Community 26 - "CustomersView.tsx"
Cohesion: 0.12
Nodes (8): handleDeleteCustomer(), CustomersHeader(), CustomersHeaderProps, CustomersView(), confirmCustomerDelete(), handleExport(), deleteCustomer(), downloadCsv()

### Community 27 - "Dashboard Utilities"
Cohesion: 0.17
Nodes (27): fetchStockMovements(), load(), fetchDashboardSnapshot(), PERIODS, SalesPeriod, ActivitySeed, addDays(), collectLowStockRows() (+19 more)

### Community 28 - "mongoose"
Cohesion: 0.12
Nodes (26): adjustStock(), cleanString(), ConflictError, deleteStockMovement(), findOwnedMovement(), getMovements(), handleControllerError(), isTenantEnforced() (+18 more)

### Community 29 - "EditCustomerDialog.tsx"
Cohesion: 0.23
Nodes (10): OPENING_BALANCE_PAYMENT_METHODS, formatDate(), formatRs(), newPaymentKey(), OpeningBalancePaymentSection(), handleSubmit(), OpeningBalancePaymentSectionProps, OpeningBalancePaymentInput (+2 more)

### Community 30 - "Invite Service"
Cohesion: 0.17
Nodes (19): acceptInvite(), bcrypt, businessIdFor(), createInvite(), listInvites(), revokeInvite(), validateInvite(), normalizeEmail() (+11 more)

### Community 31 - "CustomerProfile.tsx"
Cohesion: 0.18
Nodes (23): CustomerInvoices(), CustomerInvoicesProps, CustomerOrdersLedger(), CustomerOrdersLedgerProps, exportOrders(), FILTERS, PaymentFilter, CustomerPayments() (+15 more)

### Community 32 - "profile.ts"
Cohesion: 0.18
Nodes (17): CustomerAccountDossier(), CustomerAccountDossierProps, DetailRow(), TONE_CLASSES, CustomerNotes(), CustomerNotesProps, TONE_CLASSES, CustomerProfileSummary() (+9 more)

### Community 33 - "brands/index.ts"
Cohesion: 0.05
Nodes (71): BrandsPage(), BrandAutocomplete(), handleKeyDown(), selectBrand(), BrandAutocompleteProps, DropdownPosition, BrandDetailDialog(), BrandDetailDialogProps (+63 more)

### Community 34 - "inventory/utils.ts"
Cohesion: 0.07
Nodes (44): AdjustStockPanelProps, Direction, InventoryEmptyState(), InventoryEmptyStateProps, InventoryKpis(), InventoryKpisProps, FILTERS, MOVEMENT_BADGE_CLASS (+36 more)

### Community 35 - "backend/package.json"
Cohesion: 0.06
Nodes (41): dependencies, cloudinary@^2.5.1, cookie-parser@^1.4.7, cors@^2.8.5, dotenv@^16.6.1, express@^4.21.2, express-rate-limit@^8.7.5, helmet@^8.3.0 (+33 more)

### Community 36 - "customers/types.ts"
Cohesion: 0.22
Nodes (14): load(), fetchCustomers(), BalanceFilter, CreateCustomerInput, CreditStatus, CustomerDto, CustomerFilters, CustomerSummary (+6 more)

### Community 37 - "auth.js"
Cohesion: 0.20
Nodes (13): bcryptjs@^2.4.3, bcrypt, main(), mongoose, normalizeEmail(), parseArgs(), path, runCreateOwner() (+5 more)

### Community 38 - "Payment Integrity Test"
Cohesion: 0.18
Nodes (15): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), customerPayload(), loginAs() (+7 more)

### Community 39 - "alert-events.service.js"
Cohesion: 0.06
Nodes (46): connectDB(), mongoose, isPlaceholder(), REQUIRED_SECRETS, validateAuthEnv(), alertsStreamHandler(), http, path (+38 more)

### Community 40 - "financials.js"
Cohesion: 0.08
Nodes (36): customerSchema, mongoose, mongoose, paymentRecordSchema, paymentRecordsField, mongoose, purchaseItemSchema, purchaseReceiptSchema (+28 more)

### Community 41 - "SalesOrdersView.tsx"
Cohesion: 0.18
Nodes (14): EditOrderDialog(), EditOrderDialogProps, SalesOrdersHeader(), SalesOrdersHeaderProps, handleExport(), downloadCsv(), draftOrderFromSalesOrder(), escapeCsv() (+6 more)

### Community 42 - "SuppliersTable.tsx"
Cohesion: 0.31
Nodes (7): SupplierActionsMenu(), SupplierActionsMenuProps, PayableCell(), SuppliersTable(), SuppliersTableProps, getRowClasses(), getStatusClasses()

### Community 43 - "useAiAssistantChat.ts"
Cohesion: 0.20
Nodes (12): AiAssistantDrawer(), AiAssistantDrawerProps, createMessage(), INITIAL_MESSAGES, useAiAssistantChat(), assertOk(), readJson(), sendAssistantMessage() (+4 more)

### Community 44 - "Tsconfig Group"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 45 - "Units Group"
Cohesion: 0.22
Nodes (16): evaluateCustomerCreditLimit(), nonNegativeMoney(), assertPositiveQuantity(), CANONICAL_UNITS, convertPrice(), formatStock(), fromBasePieces(), normalizeQuantity() (+8 more)

### Community 46 - "ReceivePurchaseDialog.tsx"
Cohesion: 0.31
Nodes (8): initialValues(), itemKey(), ReceivedValues, ReceivePurchaseDialog(), handleSubmit(), receiveAll(), ReceivePurchaseDialogProps, PurchaseReceiveInput

### Community 47 - "Password Reset Service"
Cohesion: 0.19
Nodes (15): bcrypt, forgotPassword(), resetPassword(), authTokenSchema, mongoose, isConfigured(), { Resend }, resendClient() (+7 more)

### Community 48 - "customer.controller.js"
Cohesion: 0.15
Nodes (30): buildCustomerChanges(), CITIES, cleanString(), createCustomer(), CUSTOMER_TYPES, customerResponse(), deleteCustomer(), financialBusinessId() (+22 more)

### Community 49 - "alerts/utils.ts"
Cohesion: 0.09
Nodes (40): AlertItemCard(), ACTION_LABELS, CATEGORY_ICONS, CATEGORY_LABELS, CURRENCY_METRIC_KEYS, DATE_METRIC_KEYS, ENTITY_LABELS, METRIC_LABELS (+32 more)

### Community 50 - "createBusiness"
Cohesion: 0.16
Nodes (20): cookieHeader(), loginAs(), request, seed(), createAuthenticatedUser(), cookieHeader(), createBrandAs(), loginAs() (+12 more)

### Community 51 - "opening-balance-payments.test.js"
Cohesion: 0.36
Nodes (11): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), loginAs(), payCustomer() (+3 more)

### Community 52 - "EditSupplierDialog.tsx"
Cohesion: 0.11
Nodes (21): EMPTY_FORM, FieldProps, EditSupplierDialog(), handleOpeningBalancePayment(), handleSubmit(), EditSupplierDialogProps, Field(), SelectShell() (+13 more)

### Community 53 - "AddSupplierForm"
Cohesion: 0.29
Nodes (8): AddSupplierForm(), handleSubmit(), loadCode(), resetForm(), save(), Field(), SectionCard(), fetchNextSupplierCode()

### Community 54 - "Lifecycle Integrity Test"
Cohesion: 0.23
Nodes (9): cookieHeader(), createApiProduct(), createApiSupplier(), loginAs(), purchasePayload(), randomSuffix(), request, seedProduct() (+1 more)

### Community 55 - "customer.service.ts"
Cohesion: 0.20
Nodes (17): EMPTY_FORM, CustomerFilters(), CustomerFiltersProps, EditCustomerDialogProps, BALANCE_TABS, CITY_OPTIONS, CUSTOMER_TYPE_OPTIONS, ROUTE_FILTER_OPTIONS (+9 more)

### Community 56 - "Auth Api"
Cohesion: 0.14
Nodes (14): Auth API Contract, Auth Identity Model, Invite Role Rules, Auth OpenAPI Contract, Origin And Referer Check, Password Reset Flow, Auth Phase 3 Endpoints, Auth Rate Limits (+6 more)

### Community 57 - "alert.service.ts"
Cohesion: 0.17
Nodes (21): AlertsProvider(), load(), emptyStreamState(), instanceFromEventId(), StreamState, assertOk(), fetchAlerts(), JsonObject (+13 more)

### Community 58 - "stock-integrity.test.js"
Cohesion: 0.25
Nodes (7): moveCount(), movementsFor(), productApiPayload(), randomSku(), request, seedProduct(), seedSupplier()

### Community 59 - "apiFetch"
Cohesion: 0.29
Nodes (18): apiFetch(), isAuthEndpoint(), isBrowser(), isPublicAuthPath(), redirectToExpiredSession(), refreshSession(), save(), assertOk() (+10 more)

### Community 60 - "AlertsView.tsx"
Cohesion: 0.27
Nodes (9): NotificationsPage(), AlertsHeader(), AlertsList(), AlertsContext, AlertsContextValue, AlertsView(), useAlerts(), formatAlertCount() (+1 more)

### Community 61 - "customers/utils.ts"
Cohesion: 0.13
Nodes (23): CustomerActionsMenu(), CustomerActionsMenuProps, CustomerKpis(), CustomerKpisProps, CustomersFooter(), CustomersFooterProps, CustomersTable(), CustomersTableProps (+15 more)

### Community 62 - "clearTestDB"
Cohesion: 0.14
Nodes (14): app, mongoose, refreshSessionSchema, mongoose, userSchema, request, clearTestDB(), bcrypt (+6 more)

### Community 63 - "useAuthContext"
Cohesion: 0.39
Nodes (5): LoginPage(), metadata, useAuthContext(), LoginForm(), LoginView()

### Community 64 - "auth.middleware.js"
Cohesion: 0.31
Nodes (11): businessIdFor(), canManage(), changeRole(), deactivateUser(), listUsers(), authenticate(), getAccessToken(), findActiveSessionBySid() (+3 more)

### Community 65 - "phase6b-tenant.test.js"
Cohesion: 0.46
Nodes (7): cookieHeader(), createCustomer(), createProduct(), createSupplier(), loginAs(), request, seed()

### Community 66 - "app.js"
Cohesion: 0.10
Nodes (20): devDependencies, jest@^30.5.2, supertest@^7.3.2, createCustomerRequest(), createProduct(), customerPayload(), randomSuffix(), request (+12 more)

### Community 67 - "subscribeAlertsStream"
Cohesion: 0.36
Nodes (7): integerOr(), parseFrame(), subscribeAlertsStream(), connect(), notifyClose(), processFrame(), scheduleReconnect()

### Community 68 - "fetchCustomer"
Cohesion: 0.36
Nodes (8): useCustomerProfile(), load(), fetchCustomer(), applyCustomerOrderMetrics(), customerMatchesOrder(), findCustomerForOrder(), phoneDigits(), handleOpenCustomer()

### Community 69 - "Supplier Financials Test"
Cohesion: 0.33
Nodes (10): cookieHeader(), createProduct(), createPurchase(), createSupplier(), item(), loginAs(), purchasePayload(), randomSuffix() (+2 more)

### Community 70 - "sales-orders/types.ts"
Cohesion: 0.19
Nodes (19): SalesFilters(), SalesFiltersProps, STATUS_TABS, DATE_OPTIONS, HUB_OPTIONS, PAYMENT_OPTIONS, DateFilter, DraftOrderInput (+11 more)

### Community 71 - "CustomerProfile"
Cohesion: 0.33
Nodes (4): CustomerProfilePage(), CustomerProfile(), handleCreateSale(), handleRecordPayment()

### Community 72 - "OrderFormDialog"
Cohesion: 0.13
Nodes (22): status(), CustomerAutocomplete(), handleKeyDown(), selectCustomer(), NewOrderDialog(), NewOrderDialogProps, canonicalSalePrice(), EditableItem (+14 more)

### Community 73 - "PurchasesView"
Cohesion: 0.19
Nodes (12): PurchasesPage(), PurchasesView(), applyUpdatedPurchase(), handleAction(), handleDeleteConfirm(), handleExport(), handlePaymentConfirm(), handleReceiveConfirm() (+4 more)

### Community 74 - "RecordPaymentDialog.tsx"
Cohesion: 0.24
Nodes (8): newPaymentKey(), RecordPaymentDialog(), RecordPaymentDialogProps, SalesKpis(), SalesKpisProps, PAYMENT_METHODS, formatRs(), SalesKpisData

### Community 75 - "Customer Financials Test"
Cohesion: 0.35
Nodes (9): cookieHeader(), createCustomer(), createProduct(), createSale(), customerPayload(), loginAs(), randomSuffix(), request (+1 more)

### Community 76 - "SupplierPurchaseLedger.tsx"
Cohesion: 0.29
Nodes (10): priceBasisLabel(), PROFILE_BUTTON_SECONDARY, exportPurchases(), FILTERS, PurchaseRow(), STATUS_TONES, StatusFilter, SupplierPurchaseLedger() (+2 more)

### Community 77 - "Inventory Api"
Cohesion: 0.20
Nodes (10): Adjust Stock Endpoint, Inventory API Contract, Movement Flavor Breakdown, Movement Deletion Contract, Stock Movement Ledger, Movement Party Name Snapshot, Compensating Stock Movement Reversal, Immutable Stock Movements (+2 more)

### Community 78 - "Implementation Progress"
Cohesion: 0.20
Nodes (9): Purchase Standalone Compensation, Centralized Financial Recalculation, Standalone Compensation Rollback, Opening Balance Immutability, Phase 1 Customer And Supplier Financial Records, roundMoney Helper, runWithSession Helper, Serialized Recomputation Queue (+1 more)

### Community 79 - "Agents Group"
Cohesion: 0.20
Nodes (8): Cloudinary Upload Requirements, Feature Based Architecture, Next.js Breaking Changes Notice, Frontend Agent Rules, API Service Layer Rules, State Management Priority, TypeScript Rules, Cloudinary Configuration

### Community 80 - "app.js"
Cohesion: 0.11
Nodes (17): allowedOrigins, cookieParser, cors, express, helmet, chatWithAssistant(), errorHandler(), express (+9 more)

### Community 81 - "dashboard/types.ts"
Cohesion: 0.11
Nodes (31): formatCompactRs(), formatRs(), DashboardPage(), CriticalLowStock(), DashboardKpis(), Trend(), DashboardQuickActions(), DashboardView() (+23 more)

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

### Community 86 - "templates.js"
Cohesion: 0.61
Nodes (7): APP_URL(), escapeHtml(), formatDate(), invitationEmail(), layout(), passwordChangedEmail(), passwordResetEmail()

### Community 87 - "proxy.ts"
Cohesion: 0.47
Nodes (5): config, hasAuthCookie(), isPublicPath(), proxy(), PUBLIC_PATHS

### Community 89 - "suppliers/types.ts"
Cohesion: 0.16
Nodes (21): DeleteSupplierDialog(), DeleteSupplierDialogProps, PAYABLE_TABS, SupplierFilters(), SupplierFiltersProps, SupplierKpis(), SupplierKpisProps, EMPTY_SUMMARY (+13 more)

### Community 91 - "Readme Group"
Cohesion: 0.25
Nodes (8): First Owner Bootstrap Contract, Auth Phase 8 Deferrals, Auth Foundation Phase 2, First Owner Bootstrap, Backend Phase 8 Deferrals, Backend Rollout Flags, Backend StockFlow API, Test Database Guard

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
Cohesion: 0.17
Nodes (14): AppShell(), intelligenceMenu, mainMenu, NavGroup(), NavItem, roleLabel(), SidebarIcon(), sidebarIcons (+6 more)

### Community 102 - "Customers Api"
Cohesion: 0.33
Nodes (6): Customers API Contract, Customer Create Rules, Customer DTO, Customer Ledger Code, Customer Phone Normalization, Customer Update Preservation

### Community 105 - "CreatePurchaseView"
Cohesion: 0.18
Nodes (21): CreatePurchaseHeader(), availableStock(), CreatePurchaseView(), addProductRow(), handleBarcodeScan(), handleProductSelect(), handlePurchaseDateChange(), handleRemoveItem() (+13 more)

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
Nodes (12): getRegistrySnapshot(), authFor(), frameOf(), fs, makeRequest(), makeResponse(), mongoose, openStream() (+4 more)

### Community 125 - "Window Group"
Cohesion: 1.00
Nodes (3): Three window-control dots depicted in the icon, Window Icon SVG (16x16 gray line-art), Window frame glyph depicted in the icon

### Community 139 - "CreatePurchaseView.tsx"
Cohesion: 0.17
Nodes (13): CreatePurchaseHeaderProps, PurchaseSummaryCardProps, newPaymentKey(), RecordPurchasePaymentDialog(), RecordPurchasePaymentDialogProps, PAYMENT_METHODS, PURCHASE_FORM_STATUSES, CreatePurchasePayload (+5 more)

## Ambiguous Edges - Review These
- `Movement Deletion Contract` → `Compensating Stock Movement Reversal`  [AMBIGUOUS]
  backend/docs/inventory-api.md · relation: conceptually_related_to
- `Public Business API Decision` → `Brands Enforce Tenant Auth`  [AMBIGUOUS]
  PROJECT_MEMORY.md · relation: conceptually_related_to

## Knowledge Gaps
- **79 isolated node(s):** `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization`, `Customer Update Preservation`, `Supplier Code Generator` (+74 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 623 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `handleSubmit()` connect `OrderFormDialog` to `units.ts`?**
  _High betweenness centrality (0.420) - this node is a cross-community bridge._
- **What connects `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization` to the rest of the system?**
  _79 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `auth.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07017543859649122 - nodes in this community are weakly interconnected._
- **Why does `status()` connect `OrderFormDialog` to `alert-engine.test.js`?**
  _High betweenness centrality (0.420) - this node is a cross-community bridge._
- **Should `SupplierDetailPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1330049261083744 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Movement Deletion Contract` and `Compensating Stock Movement Reversal`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Public Business API Decision` and `Brands Enforce Tenant Auth`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._