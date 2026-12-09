# Graph Report - inv_system  (2026-12-08)

## Corpus Check
- 344 files · ~219,656 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .example 1, .ico 1)

## Summary
- 2598 nodes · 7363 edges · 121 communities (112 shown, 9 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 308 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `55aafe16`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- RegisterView.tsx
- CustomerProfile.tsx
- Purchase Controller
- mongoose
- Sale Order Controller
- sale-summary.service.js
- n8n-create.test.js
- alert.service.js
- EditProductModal.tsx
- CreatePurchaseView.tsx
- Sales Orders View
- OrdersTable.tsx
- Product Controller
- PurchasesView.tsx
- Package Group
- PurchaseContextCard.tsx
- auth.routes.js
- products/page.tsx
- supplier.controller.js
- Brand Controller
- test-db.js
- financials.js
- supplier.service.ts
- react
- Supplier Detail Data
- session.service.js
- ai-assistant.service.js
- migrate-auth-tenancy.js
- inventory.controller.js
- EditSupplierDialog.tsx
- Invite Service
- products/add/page.tsx
- profile.ts
- brands/index.ts
- SalesOrder
- dependencies
- n8n-auth.test.js
- createBusiness
- Payment Integrity Test
- alert-events.service.js
- AuthProvider.tsx
- SalesOrdersView.tsx
- OpeningBalancePaymentSection.tsx
- useAiAssistantChat.ts
- Tsconfig Group
- Units Group
- auth.service.ts
- Password Reset Service
- customer.controller.js
- alerts/utils.ts
- customers/utils.ts
- opening-balance-payments.test.js
- DashboardPreview.tsx
- dashboard/utils.test.ts
- Lifecycle Integrity Test
- SuppliersView.tsx
- Auth Api
- backend/package.json
- next
- apiFetch
- scripts
- customers/types.ts
- auth.js
- AddSupplierForm.tsx
- upload.middleware.js
- dashboard/types.ts
- Customer.js
- devDependencies
- inventory/page.tsx
- Supplier Financials Test
- sales-orders/utils.ts
- layout.tsx
- RecordPaymentDialog.tsx
- AdjustStockPanel.tsx
- migrate-indexes.js
- Customer Financials Test
- NewOrderDialog.tsx
- Inventory Api
- Implementation Progress
- Agents Group
- api-idempotency.js
- dashboard/types.ts
- Skill Group
- Sales Orders Api
- Purchases Api
- Tenancy Group
- CustomerAutocomplete
- app.js
- suppliers/types.ts
- Readme Group
- units.ts
- setup-dotenv.test.js
- Project Memory
- Brands Api
- Implementation Progress
- financials.js
- rate-limit.middleware.js
- n8n-auth.middleware.js
- server.js
- AppShell
- Customers Api
- alert-engine.test.js
- CreatePurchaseView
- proxy.ts
- purchases/utils.ts
- alert-catalog.js
- lifecycle.js
- Suppliers Api
- Project Memory
- Agents Group
- Implementation Progress
- disconnectTestDB
- Window Group
- Globe Group
- Next Group
- Project Memory
- File Group
- Vercel Group
- Readme Group
- Project Memory

## God Nodes (most connected - your core abstractions)
1. `react` - 83 edges
2. `apiFetch()` - 73 edges
3. `mongoose` - 45 edges
4. `SalesOrdersView()` - 37 edges
5. `AppShell()` - 37 edges
6. `CreatePurchaseView()` - 37 edges
7. `next` - 37 edges
8. `publishAlertsChanged()` - 35 edges
9. `connectTestDB()` - 34 edges
10. `PurchasesView()` - 34 edges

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

## Communities (121 total, 9 thin omitted)

### Community 0 - "RegisterView.tsx"
Cohesion: 0.39
Nodes (8): metadata, RegisterPage(), InviteRegisterForm(), RegisterView(), ResetPasswordForm(), doPasswordsMatch(), isPasswordValid(), passwordStrength()

### Community 1 - "CustomerProfile.tsx"
Cohesion: 0.07
Nodes (64): priceBasisLabel(), SupplierProfilePage(), CustomerInvoices(), CustomerInvoicesProps, CustomerOrdersLedger(), CustomerOrdersLedgerProps, exportOrders(), FILTERS (+56 more)

### Community 2 - "Purchase Controller"
Cohesion: 0.13
Nodes (44): applyStockReceipt(), basePurchasePrice(), buildPurchaseChanges(), clamp(), cleanString(), ConflictError, createPurchase(), createReceiptEntry() (+36 more)

### Community 3 - "mongoose"
Cohesion: 0.09
Nodes (28): authTokenSchema, mongoose, customerSchema, mongoose, mongoose, paymentRecordSchema, paymentRecordsField, mongoose (+20 more)

### Community 4 - "Sale Order Controller"
Cohesion: 0.14
Nodes (42): applyStockAdjustments(), buildOrderChanges(), clamp(), cleanString(), ConflictError, createSaleOrder(), customerIdOf(), deleteSaleOrder() (+34 more)

### Community 5 - "sale-summary.service.js"
Cohesion: 0.14
Nodes (24): getSaleOrderSummary(), buildOutstandingPipeline(), buildRangePipeline(), buildSaleSummary(), getSaleSummaryTimeZone(), money(), mongoose, netSalesExpression() (+16 more)

### Community 6 - "n8n-create.test.js"
Cohesion: 0.13
Nodes (13): apiIdempotencyRecordSchema, IDEMPOTENCY_SCOPES, IDEMPOTENCY_STATUSES, mongoose, cookieHeader(), loginAs(), mongoose, request (+5 more)

### Community 7 - "alert.service.js"
Cohesion: 0.22
Nodes (16): compareAlerts(), dedupeKey(), listAlerts(), matchesFilters(), toUtcMs(), utcDayBounds(), buildAlert(), isoDate() (+8 more)

### Community 8 - "EditProductModal.tsx"
Cohesion: 0.14
Nodes (19): setPriceUnit(), buildInitialForm(), CatalogStatus, EditProductModal(), setPriceUnit(), submit(), EditProductModalProps, Field() (+11 more)

### Community 9 - "CreatePurchaseView.tsx"
Cohesion: 0.11
Nodes (23): CreatePurchaseHeader(), CreatePurchaseHeaderProps, PurchaseReceiptsDialog(), PurchaseReceiptsDialogProps, PurchaseSummaryCardProps, initialValues(), itemKey(), ReceivedValues (+15 more)

### Community 10 - "Sales Orders View"
Cohesion: 0.17
Nodes (22): handleCreateSale(), handleRecordPayment(), SalesOrdersView(), handleCancelConfirm(), handleCreateOrder(), handleDeleteOrder(), handleRecordPayment(), handleUpdateOrder() (+14 more)

### Community 11 - "OrdersTable.tsx"
Cohesion: 0.17
Nodes (15): RecentOrders(), RecentOrdersProps, CancelOrderDialog(), CancelOrderDialogProps, DeleteOrderDialog(), DeleteOrderDialogProps, SalesKpis(), SalesKpisProps (+7 more)

### Community 12 - "Product Controller"
Cohesion: 0.15
Nodes (29): ensureCloudinaryConfigured(), getCloudinaryConfig(), buildProductMovement(), canonicalPriceFromBody(), ConflictError, createProduct(), deleteProduct(), destroyCloudinaryImage() (+21 more)

### Community 13 - "PurchasesView.tsx"
Cohesion: 0.09
Nodes (29): DeletePurchaseDialog(), DeletePurchaseDialogProps, ACTIONS, PurchaseActionsMenu(), PurchaseActionsMenuProps, PurchasesFooter(), PurchasesFooterProps, PurchasesHeader() (+21 more)

### Community 14 - "Package Group"
Cohesion: 0.07
Nodes (33): eslintConfig, dependencies, next@16.4.6, react@19.3.0, react-dom@19.3.0, devDependencies, eslint@^9, eslint-config-next@16.4.6 (+25 more)

### Community 15 - "PurchaseContextCard.tsx"
Cohesion: 0.17
Nodes (22): DateTextInput(), commit(), DateTextInputProps, PurchaseContextCard(), PurchaseContextCardProps, PurchaseDetailDialog(), PurchaseDetailDialogProps, PurchasePreviewDialog() (+14 more)

### Community 16 - "auth.routes.js"
Cohesion: 0.12
Nodes (28): bcrypt, clearAuthCookies(), cookieOptions(), DUMMY_PASSWORD_HASH, login(), logout(), me(), refresh() (+20 more)

### Community 17 - "products/page.tsx"
Cohesion: 0.28
Nodes (14): DetailItem(), Flag(), ProductDetailModal(), handleDelete(), ProductDetailModalProps, ProductsPage(), ProductsPageContent(), load() (+6 more)

### Community 18 - "supplier.controller.js"
Cohesion: 0.16
Nodes (28): buildSupplierChanges(), cleanString(), createSupplier(), deleteSupplier(), findOwnedSupplier(), generateSupplierCode(), getNextSupplierCode(), getSupplierByCode() (+20 more)

### Community 19 - "Brand Controller"
Cohesion: 0.21
Nodes (24): cleanString(), ConflictError, createBrand(), escapeRegex(), findOwnedBrand(), getBrandById(), handleControllerError(), isTenantEnforced() (+16 more)

### Community 20 - "test-db.js"
Cohesion: 0.18
Nodes (15): createCustomer(), customerPayload(), randomSuffix(), request, clearTestDB(), connectTestDB(), databaseNameFromUri(), mongoose (+7 more)

### Community 21 - "financials.js"
Cohesion: 0.15
Nodes (28): cleanString(), OpeningBalancePaymentConflictError, OpeningBalancePaymentNotFoundError, OpeningBalancePaymentValidationError, recordOpeningBalancePayment(), refreshFinancials(), scopedFilter(), buildLegacyBalancePayment() (+20 more)

### Community 22 - "supplier.service.ts"
Cohesion: 0.34
Nodes (14): loadSuppliers(), load(), assertOk(), createSupplier(), deleteSupplier(), fetchSupplier(), fetchSuppliers(), formatDate() (+6 more)

### Community 23 - "react"
Cohesion: 0.11
Nodes (27): fetchInventoryProducts(), formatStockWithPieces(), parseMoneyInput(), Product, DropdownPosition, ProductPicker(), handleKeyDown(), selectProduct() (+19 more)

### Community 24 - "Supplier Detail Data"
Cohesion: 0.13
Nodes (23): DOT_CLASSES, SupplierActivityTimelineProps, MasterProfileRow, Purchase, PurchaseDelivery, PurchaseLine, PurchaseStatus, SupplierInvoiceRow (+15 more)

### Community 25 - "session.service.js"
Cohesion: 0.20
Nodes (20): authenticate(), getAccessToken(), createSession(), findActiveSessionBySid(), mongoose, notifyStreamClosure(), rawId(), revokeAllSessionsForUser() (+12 more)

### Community 26 - "ai-assistant.service.js"
Cohesion: 0.13
Nodes (26): chatWithAssistant(), validate(), express, router, AiAssistantServiceError, buildPayload(), extractAssistantPayload(), extractReply() (+18 more)

### Community 27 - "migrate-auth-tenancy.js"
Cohesion: 0.18
Nodes (14): applyBackfill(), collectCounts(), databaseNameFromUri(), main(), missingBusinessIdFilter(), mongoose, parseArgs(), path (+6 more)

### Community 28 - "inventory.controller.js"
Cohesion: 0.16
Nodes (22): adjustStock(), cleanString(), ConflictError, deleteStockMovement(), findOwnedMovement(), getMovements(), handleControllerError(), isTenantEnforced() (+14 more)

### Community 29 - "EditSupplierDialog.tsx"
Cohesion: 0.16
Nodes (12): EditSupplierDialog(), handleOpeningBalancePayment(), handleSubmit(), EditSupplierDialogProps, Field(), SelectShell(), toInput(), ProductMultiSelect() (+4 more)

### Community 30 - "Invite Service"
Cohesion: 0.17
Nodes (19): acceptInvite(), bcrypt, businessIdFor(), createInvite(), listInvites(), revokeInvite(), validateInvite(), normalizeEmail() (+11 more)

### Community 31 - "products/add/page.tsx"
Cohesion: 0.18
Nodes (12): AddProductForm(), resetForm(), setPrice(), submit(), AddProductPage(), blankForm(), emptyCanonicalPrices(), initialForm (+4 more)

### Community 32 - "profile.ts"
Cohesion: 0.18
Nodes (17): CustomerAccountDossier(), CustomerAccountDossierProps, DetailRow(), TONE_CLASSES, CustomerNotes(), CustomerNotesProps, TONE_CLASSES, CustomerProfileSummary() (+9 more)

### Community 33 - "brands/index.ts"
Cohesion: 0.05
Nodes (71): BrandsPage(), BrandAutocomplete(), handleKeyDown(), selectBrand(), BrandAutocompleteProps, DropdownPosition, BrandDetailDialog(), BrandDetailDialogProps (+63 more)

### Community 34 - "SalesOrder"
Cohesion: 0.17
Nodes (9): EditOrderDialog(), EditOrderDialogProps, OrderActionsMenu(), OrderActionsMenuProps, itemLabel(), OrdersTable(), OrdersTableProps, SalesOrder (+1 more)

### Community 35 - "dependencies"
Cohesion: 0.17
Nodes (12): dependencies, bcryptjs@^2.4.3, cors@^2.8.5, express@^4.21.2, helmet@^8.3.0, mongoose@^8.9.5, resend@^6.39.0, zod@^4.6.7 (+4 more)

### Community 36 - "n8n-auth.test.js"
Cohesion: 0.24
Nodes (3): cookieHeader(), loginAs(), request

### Community 37 - "createBusiness"
Cohesion: 0.09
Nodes (30): cookieHeader(), loginAs(), request, seed(), authFor(), createAuthenticatedUser(), frameOf(), fs (+22 more)

### Community 38 - "Payment Integrity Test"
Cohesion: 0.18
Nodes (15): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), customerPayload(), loginAs() (+7 more)

### Community 39 - "alert-events.service.js"
Cohesion: 0.11
Nodes (33): accessTokenExpiresAtMs(), addToRegistry(), closeSessionsForUser(), closeSessionStreams(), closeStream(), crypto, ensureVersion(), getAccessTokenFromRequest() (+25 more)

### Community 40 - "AuthProvider.tsx"
Cohesion: 0.22
Nodes (9): AuthContext, AuthContextValue, useAuthContext(), LoginForm(), AuthUser, InviteAcceptFormValues, InviteDetails, LoginFormValues (+1 more)

### Community 41 - "SalesOrdersView.tsx"
Cohesion: 0.16
Nodes (23): SalesFilters(), SalesFiltersProps, STATUS_TABS, SalesOrdersHeader(), SalesOrdersHeaderProps, DATE_OPTIONS, HUB_OPTIONS, ORDER_STATUS_OPTIONS (+15 more)

### Community 42 - "OpeningBalancePaymentSection.tsx"
Cohesion: 0.23
Nodes (10): OPENING_BALANCE_PAYMENT_METHODS, formatDate(), formatRs(), newPaymentKey(), OpeningBalancePaymentSection(), handleSubmit(), OpeningBalancePaymentSectionProps, OpeningBalancePaymentInput (+2 more)

### Community 43 - "useAiAssistantChat.ts"
Cohesion: 0.15
Nodes (17): RootLayout(), AiAssistantDrawer(), AiAssistantDrawerProps, AiAssistantChatContext, AiAssistantChatContextValue, AiAssistantProvider(), createInitialMessages(), createMessage() (+9 more)

### Community 44 - "Tsconfig Group"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 45 - "Units Group"
Cohesion: 0.21
Nodes (20): orderedBaseQuantityOf(), receivedBaseQuantityOf(), receivingProgress(), assertPositiveQuantity(), CANONICAL_UNITS, cleanString(), convertPrice(), formatStock() (+12 more)

### Community 46 - "auth.service.ts"
Cohesion: 0.29
Nodes (10): AuthProvider(), loadInvite(), acceptInvite(), ApiError, getMe(), login(), logout(), requestJson() (+2 more)

### Community 47 - "Password Reset Service"
Cohesion: 0.18
Nodes (21): bcrypt, forgotPassword(), resetPassword(), APP_URL(), escapeHtml(), formatDate(), invitationEmail(), layout() (+13 more)

### Community 48 - "customer.controller.js"
Cohesion: 0.14
Nodes (32): buildCustomerChanges(), CITIES, cleanString(), createCustomer(), CUSTOMER_TYPES, customerIdempotencyPayload(), customerResponse(), deleteCustomer() (+24 more)

### Community 49 - "alerts/utils.ts"
Cohesion: 0.05
Nodes (77): NotificationsPage(), AlertItemCard(), AlertsHeader(), AlertsList(), AlertsContext, AlertsContextValue, AlertsProvider(), load() (+69 more)

### Community 50 - "customers/utils.ts"
Cohesion: 0.06
Nodes (41): CustomerActionsMenu(), CustomerActionsMenuProps, CustomerFilters(), CustomerFiltersProps, CustomerKpis(), CustomerKpisProps, CustomersFooter(), CustomersFooterProps (+33 more)

### Community 51 - "opening-balance-payments.test.js"
Cohesion: 0.36
Nodes (11): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), loginAs(), payCustomer() (+3 more)

### Community 52 - "DashboardPreview.tsx"
Cohesion: 0.21
Nodes (10): LoginPage(), metadata, metadata, ResetPasswordPage(), DashboardPreview(), tiltStyle, LoginView(), ResetPasswordView() (+2 more)

### Community 53 - "dashboard/utils.test.ts"
Cohesion: 0.10
Nodes (33): formatCompactRs(), DashboardKpis(), DashboardKpisProps, KpiCard(), DetailRow(), ProfitDetailDialog(), ProfitDetailDialogProps, rangeLabel() (+25 more)

### Community 54 - "Lifecycle Integrity Test"
Cohesion: 0.18
Nodes (11): mongoose, refreshSessionSchema, cookieHeader(), createApiProduct(), createApiSupplier(), loginAs(), purchasePayload(), randomSuffix() (+3 more)

### Community 55 - "SuppliersView.tsx"
Cohesion: 0.08
Nodes (31): DeleteSupplierDialog(), DeleteSupplierDialogProps, SupplierActionsMenu(), SupplierActionsMenuProps, SupplierFilters(), SupplierKpis(), SupplierKpisProps, PAGE_SIZES (+23 more)

### Community 56 - "Auth Api"
Cohesion: 0.14
Nodes (14): Auth API Contract, Auth Identity Model, Invite Role Rules, Auth OpenAPI Contract, Origin And Referer Check, Password Reset Flow, Auth Phase 3 Endpoints, Auth Rate Limits (+6 more)

### Community 57 - "backend/package.json"
Cohesion: 0.18
Nodes (10): cloudinary@^2.5.1, cookie-parser@^1.4.7, jsonwebtoken@^9.0.2, main, name, private, version, cloudinary (+2 more)

### Community 58 - "next"
Cohesion: 0.31
Nodes (7): ForgotPasswordPage(), metadata, ForgotPasswordForm(), ForgotPasswordView(), forgotPassword(), nextConfig, next

### Community 59 - "apiFetch"
Cohesion: 0.16
Nodes (29): apiFetch(), isAuthEndpoint(), isBrowser(), isPublicAuthPath(), redirectToExpiredSession(), refreshSession(), save(), PurchasesView() (+21 more)

### Community 60 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, create-owner, dev, migrate:auth-tenancy, migrate:indexes, start, test, test:watch

### Community 61 - "customers/types.ts"
Cohesion: 0.10
Nodes (51): AddCustomerForm(), handleSubmit(), loadCode(), resetForm(), EMPTY_FORM, Field(), SectionCard(), SelectShell() (+43 more)

### Community 62 - "auth.js"
Cohesion: 0.10
Nodes (25): bcrypt, main(), mongoose, normalizeEmail(), parseArgs(), path, runCreateOwner(), slugify() (+17 more)

### Community 63 - "AddSupplierForm.tsx"
Cohesion: 0.18
Nodes (13): AddSupplierForm(), handleSubmit(), loadCode(), resetForm(), save(), EMPTY_FORM, Field(), FieldProps (+5 more)

### Community 64 - "upload.middleware.js"
Cohesion: 0.33
Nodes (5): multer@^1.4.5-lts.1, multer, storage, upload, multer

### Community 65 - "dashboard/types.ts"
Cohesion: 0.09
Nodes (52): formatRs(), useDashboard(), load(), loadSummary(), assertOk(), fetchDashboardSnapshot(), fetchSaleOrderSummary(), PERIODS (+44 more)

### Community 66 - "Customer.js"
Cohesion: 0.07
Nodes (25): mongoose, productSchema, mongoose, stockMovementSchema, customerSeed(), seedCustomer(), createProduct(), createSupplier() (+17 more)

### Community 67 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, jest@^30.5.2, nodemon@^3.1.9, supertest@^7.3.2, jest, nodemon

### Community 68 - "inventory/page.tsx"
Cohesion: 0.06
Nodes (47): AdjustStockPanelProps, Direction, InventoryEmptyState(), InventoryEmptyStateProps, InventoryKpis(), InventoryKpisProps, FILTERS, MOVEMENT_BADGE_CLASS (+39 more)

### Community 69 - "Supplier Financials Test"
Cohesion: 0.33
Nodes (10): cookieHeader(), createProduct(), createPurchase(), createSupplier(), item(), loginAs(), purchasePayload(), randomSuffix() (+2 more)

### Community 70 - "sales-orders/utils.ts"
Cohesion: 0.16
Nodes (12): priced(), handleExport(), downloadCsv(), escapeCsv(), filterOrders(), getSalesKpis(), getStatusCounts(), ordersToCsv() (+4 more)

### Community 71 - "layout.tsx"
Cohesion: 0.40
Nodes (3): inter, jetbrainsMono, metadata

### Community 72 - "RecordPaymentDialog.tsx"
Cohesion: 0.40
Nodes (4): newPaymentKey(), RecordPaymentDialog(), RecordPaymentDialogProps, PAYMENT_METHODS

### Community 73 - "AdjustStockPanel.tsx"
Cohesion: 0.31
Nodes (10): AdjustStockPanel(), changeDirection(), changeQuantity(), changeUnit(), clampQuantity(), handleSubmit(), stepQuantity(), adjustStock() (+2 more)

### Community 74 - "migrate-indexes.js"
Cohesion: 0.15
Nodes (22): ALERT_INDEXES, databaseNameFromUri(), describeIndexOptions(), findCompoundUniqueIndex(), findOldGlobalUniqueIndex(), getIndexes(), main(), mongoose (+14 more)

### Community 75 - "Customer Financials Test"
Cohesion: 0.35
Nodes (9): cookieHeader(), createCustomer(), createProduct(), createSale(), customerPayload(), loginAs(), randomSuffix(), request (+1 more)

### Community 76 - "NewOrderDialog.tsx"
Cohesion: 0.67
Nodes (3): NewOrderDialog(), NewOrderDialogProps, createEmptyDraftOrder()

### Community 77 - "Inventory Api"
Cohesion: 0.20
Nodes (10): Adjust Stock Endpoint, Inventory API Contract, Movement Flavor Breakdown, Movement Deletion Contract, Stock Movement Ledger, Movement Party Name Snapshot, Compensating Stock Movement Reversal, Immutable Stock Movements (+2 more)

### Community 78 - "Implementation Progress"
Cohesion: 0.20
Nodes (9): Purchase Standalone Compensation, Centralized Financial Recalculation, Standalone Compensation Rollback, Opening Balance Immutability, Phase 1 Customer And Supplier Financial Records, roundMoney Helper, runWithSession Helper, Serialized Recomputation Queue (+1 more)

### Community 79 - "Agents Group"
Cohesion: 0.20
Nodes (8): Cloudinary Upload Requirements, Feature Based Architecture, Next.js Breaking Changes Notice, Frontend Agent Rules, API Service Layer Rules, State Management Priority, TypeScript Rules, Cloudinary Configuration

### Community 80 - "api-idempotency.js"
Cohesion: 0.17
Nodes (21): acquireRecoveryLease(), canonicalize(), cleanString(), crypto, executeIdempotentCreate(), findDomainResource(), getIdempotencyKey(), handleExistingRecord() (+13 more)

### Community 81 - "dashboard/types.ts"
Cohesion: 0.24
Nodes (10): formatNumber(), DashboardPage(), CriticalLowStock(), DashboardQuickActions(), DashboardView(), DataSourceStrip(), ICON, OperationalActivity() (+2 more)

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

### Community 86 - "CustomerAutocomplete"
Cohesion: 1.00
Nodes (3): CustomerAutocomplete(), handleKeyDown(), selectCustomer()

### Community 87 - "app.js"
Cohesion: 0.13
Nodes (15): allowedOrigins, app, cookieParser, cors, express, helmet, errorHandler(), router (+7 more)

### Community 89 - "suppliers/types.ts"
Cohesion: 0.20
Nodes (18): PAYABLE_TABS, SupplierFiltersProps, REGION_FILTER_OPTIONS, SORT_OPTIONS, STATUS_FILTER_OPTIONS, CreateSupplierInput, HubKey, PayableFilter (+10 more)

### Community 91 - "Readme Group"
Cohesion: 0.25
Nodes (8): First Owner Bootstrap Contract, Auth Phase 8 Deferrals, Auth Foundation Phase 2, First Owner Bootstrap, Backend Phase 8 Deferrals, Backend Rollout Flags, Backend StockFlow API, Test Database Guard

### Community 92 - "units.ts"
Cohesion: 0.12
Nodes (29): status(), CANONICAL_PRICE_DECIMALS, convertPrice(), fromBasePieces(), normalizeUnit(), parseCanonicalPrice(), PIECES_PER_UNIT, priceForUnit() (+21 more)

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

### Community 97 - "financials.js"
Cohesion: 0.22
Nodes (20): evaluateCustomerCreditLimit(), nonNegativeMoney(), aggregateCustomerFinancials(), aggregateSupplierFinancials(), deriveCustomerFinancialSummary(), deriveSupplierFinancialSummary(), mongoose, nonNegativeMoney() (+12 more)

### Community 98 - "rate-limit.middleware.js"
Cohesion: 0.12
Nodes (20): express-rate-limit@^8.7.5, requireRole(), allowedOrigins(), checkOrigin(), requestOrigin(), UNSAFE_METHODS, aiAssistantLimiter, clientIp() (+12 more)

### Community 99 - "n8n-auth.middleware.js"
Cohesion: 0.25
Nodes (13): enforceTenantAuth(), hasValidBusinessContext(), isEnabled(), requireRoleWhenEnforced(), authenticateN8nService(), crypto, enforceTenantAuthOrN8n(), getProvidedSecret() (+5 more)

### Community 100 - "server.js"
Cohesion: 0.14
Nodes (11): isPlaceholder(), REQUIRED_SECRETS, validateAuthEnv(), http, path, startServer(), cleanupStream(), stream (+3 more)

### Community 101 - "AppShell"
Cohesion: 0.14
Nodes (17): AppShell(), intelligenceMenu, mainMenu, NavGroup(), NavItem, roleLabel(), SidebarIcon(), sidebarIcons (+9 more)

### Community 102 - "Customers Api"
Cohesion: 0.33
Nodes (6): Customers API Contract, Customer Create Rules, Customer DTO, Customer Ledger Code, Customer Phone Normalization, Customer Update Preservation

### Community 103 - "alert-engine.test.js"
Cohesion: 0.17
Nodes (10): makeCustomer(), makeProduct(), makePurchase(), makeSale(), makeSupplier(), mongoose, nextSuffix(), NOW (+2 more)

### Community 105 - "CreatePurchaseView"
Cohesion: 0.30
Nodes (15): availableStock(), CreatePurchaseView(), addProductRow(), handleBarcodeScan(), handleProductSelect(), handleRemoveItem(), handleSupplierQueryChange(), handleSupplierSelect() (+7 more)

### Community 106 - "proxy.ts"
Cohesion: 0.47
Nodes (5): config, hasAuthCookie(), isPublicPath(), proxy(), PUBLIC_PATHS

### Community 107 - "purchases/utils.ts"
Cohesion: 0.33
Nodes (11): handlePurchaseDateChange(), addDays(), calculateLineTotal(), calculatePurchaseTotals(), effectiveLineUnitPrice(), hubKeyFromString(), lineSubtotal(), matchesDateRange() (+3 more)

### Community 109 - "alert-catalog.js"
Cohesion: 0.17
Nodes (14): alertQuerySchema, alertsStreamHandler(), listAlertsHandler(), { z }, express, router, ALERT_DEFINITIONS, ALERT_TYPES (+6 more)

### Community 110 - "lifecycle.js"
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

### Community 118 - "disconnectTestDB"
Cohesion: 0.22
Nodes (12): disconnectTestDB(), connect(), cookieHeader(), disconnect(), financials(), getSummary(), lineItem(), loginAs() (+4 more)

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 689 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `status()` connect `units.ts` to `alert-engine.test.js`?**
  _High betweenness centrality (0.433) - this node is a cross-community bridge._
- **What connects `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization` to the rest of the system?**
  _79 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `CustomerProfile.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07092907092907093 - nodes in this community are weakly interconnected._
- **Why does `normalizeUnit()` connect `units.ts` to `CustomerProfile.tsx`, `inventory/page.tsx`, `EditProductModal.tsx`, `AdjustStockPanel.tsx`, `CreatePurchaseView.tsx`, `CreatePurchaseView`, `purchases/utils.ts`, `react`?**
  _High betweenness centrality (0.314) - this node is a cross-community bridge._
- **Should `Purchase Controller` be split into smaller, more focused modules?**
  _Cohesion score 0.13499245852187028 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Movement Deletion Contract` and `Compensating Stock Movement Reversal`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Public Business API Decision` and `Brands Enforce Tenant Auth`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._