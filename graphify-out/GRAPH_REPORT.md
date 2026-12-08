# Graph Report - inv_system  (2026-12-08)

## Corpus Check
- 345 files · ~220,304 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .example 1, .ico 1)

## Summary
- 2603 nodes · 7382 edges · 132 communities (119 shown, 13 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 308 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fe08fa15`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- customers/utils.ts
- SupplierDetailPage.tsx
- Purchase Controller
- mongoose
- Sale Order Controller
- sale-summary.service.js
- n8n-create.test.js
- alert.service.js
- units.ts
- CreatePurchaseView.tsx
- Sales Orders View
- react
- Product Controller
- PurchasesView.tsx
- Package Group
- PurchaseContextCard.tsx
- auth.routes.js
- dashboard/utils.ts
- supplier.controller.js
- Brand Controller
- customer.service.ts
- financials.js
- supplier.service.ts
- purchases/utils.ts
- Supplier Detail Data
- session.service.js
- ai-assistant.service.js
- create-owner.js
- inventory.controller.js
- EditSupplierDialog.tsx
- Invite Service
- CustomerOrdersLedger.tsx
- profile.ts
- brands/index.ts
- alert.service.ts
- dependencies
- n8n-auth.test.js
- alert-stream.test.js
- Payment Integrity Test
- alert-events.service.js
- SalesSummarySection.tsx
- SalesOrdersView.tsx
- OpeningBalancePaymentSection.tsx
- useAiAssistantChat.ts
- Tsconfig Group
- Units Group
- profile-ui.tsx
- Password Reset Service
- customer.controller.js
- alerts/utils.ts
- customers/utils.ts
- opening-balance-payments.test.js
- auth.service.ts
- dashboard/utils.test.ts
- Lifecycle Integrity Test
- SuppliersView.tsx
- Auth Api
- CustomerProfile.tsx
- auth.middleware.js
- apiFetch
- scripts
- customers/types.ts
- createBusiness
- AddSupplierForm.tsx
- upload.middleware.js
- dashboard/types.ts
- Customer.js
- backend/package.json
- inventory/page.tsx
- Supplier Financials Test
- sales-orders/utils.ts
- AlertsProvider.tsx
- stock-integrity.test.js
- apiFetch
- migrate-indexes.js
- Customer Financials Test
- AlertsView.tsx
- Inventory Api
- Implementation Progress
- Agents Group
- api-idempotency.js
- dashboard/types.ts
- Skill Group
- Sales Orders Api
- Purchases Api
- Tenancy Group
- OrderFormDialog.tsx
- app.js
- EditCustomerDialog
- suppliers/types.ts
- product-inventory-tenant.test.js
- Readme Group
- OrderFormDialog
- setup-dotenv.test.js
- Project Memory
- Brands Api
- Implementation Progress
- financials.js
- middlewares.test.js
- n8n-auth.middleware.js
- server.js
- AppShell
- Customers Api
- alert-engine.test.js
- ReceivePurchaseDialog.tsx
- CreatePurchaseView
- proxy.ts
- SuppliersTable.tsx
- fetchInventoryProducts
- templates.js
- lifecycle.js
- Suppliers Api
- phase6b-tenant.test.js
- Project Memory
- Agents Group
- subscribeAlertsStream
- Implementation Progress
- ProductAutocomplete.tsx
- disconnectTestDB
- cleanupStream
- SuppliersHeader.tsx
- express-rate-limit
- resend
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
9. `connectTestDB()` - 35 edges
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

## Communities (132 total, 13 thin omitted)

### Community 0 - "customers/utils.ts"
Cohesion: 0.14
Nodes (22): CustomerActionsMenu(), CustomerActionsMenuProps, CustomerKpis(), CustomerKpisProps, CustomersTable(), CustomersTableProps, OutstandingCell(), DeleteCustomerDialogProps (+14 more)

### Community 1 - "SupplierDetailPage.tsx"
Cohesion: 0.15
Nodes (24): priceBasisLabel(), SupplierProfilePage(), PROFILE_BUTTON_SECONDARY, PROFILE_NUMERIC, ProfileBadge(), ProfileErrorState(), ProfileLoadingState(), ProfileMetaItem() (+16 more)

### Community 2 - "Purchase Controller"
Cohesion: 0.13
Nodes (45): applyStockReceipt(), basePurchasePrice(), buildPurchaseChanges(), clamp(), cleanString(), ConflictError, createPurchase(), createReceiptEntry() (+37 more)

### Community 3 - "mongoose"
Cohesion: 0.08
Nodes (30): applyBackfill(), collectCounts(), databaseNameFromUri(), main(), missingBusinessIdFilter(), mongoose, parseArgs(), path (+22 more)

### Community 4 - "Sale Order Controller"
Cohesion: 0.13
Nodes (44): applyStockAdjustments(), buildOrderChanges(), clamp(), cleanString(), ConflictError, createSaleOrder(), customerIdOf(), deleteSaleOrder() (+36 more)

### Community 5 - "sale-summary.service.js"
Cohesion: 0.14
Nodes (24): getSaleOrderSummary(), buildOutstandingPipeline(), buildRangePipeline(), buildSaleSummary(), getSaleSummaryTimeZone(), money(), mongoose, netSalesExpression() (+16 more)

### Community 6 - "n8n-create.test.js"
Cohesion: 0.09
Nodes (25): apiIdempotencyRecordSchema, IDEMPOTENCY_SCOPES, IDEMPOTENCY_STATUSES, mongoose, authTokenSchema, mongoose, mongoose, productSchema (+17 more)

### Community 7 - "alert.service.js"
Cohesion: 0.12
Nodes (30): alertQuerySchema, listAlertsHandler(), { z }, express, router, compareAlerts(), dedupeKey(), listAlerts() (+22 more)

### Community 8 - "units.ts"
Cohesion: 0.06
Nodes (63): CANONICAL_PRICE_DECIMALS, convertPrice(), fromBasePieces(), normalizeUnit(), parseMoneyInput(), PIECES_PER_UNIT, priceForUnit(), pricePerPiece() (+55 more)

### Community 9 - "CreatePurchaseView.tsx"
Cohesion: 0.13
Nodes (17): CreatePurchaseHeader(), CreatePurchaseHeaderProps, PurchaseReceiptsDialogProps, newPaymentKey(), RecordPurchasePaymentDialog(), RecordPurchasePaymentDialogProps, PAYMENT_METHODS, PURCHASE_FORM_STATUSES (+9 more)

### Community 10 - "Sales Orders View"
Cohesion: 0.18
Nodes (22): SalesOrdersPage(), SalesOrdersView(), handleCancelConfirm(), handleCreateOrder(), handleDeleteOrder(), handleRecordPayment(), handleUpdateOrder(), loadData() (+14 more)

### Community 11 - "react"
Cohesion: 0.13
Nodes (18): CancelOrderDialog(), CancelOrderDialogProps, DeleteOrderDialog(), DeleteOrderDialogProps, OrderActionsMenu(), OrderActionsMenuProps, itemLabel(), OrdersTable() (+10 more)

### Community 12 - "Product Controller"
Cohesion: 0.15
Nodes (29): ensureCloudinaryConfigured(), getCloudinaryConfig(), buildProductMovement(), canonicalPriceFromBody(), ConflictError, createProduct(), deleteProduct(), destroyCloudinaryImage() (+21 more)

### Community 13 - "PurchasesView.tsx"
Cohesion: 0.11
Nodes (26): DeletePurchaseDialog(), DeletePurchaseDialogProps, ACTIONS, PurchaseActionsMenu(), PurchaseActionsMenuProps, PurchasesFooter(), PurchasesFooterProps, PurchasesHeader() (+18 more)

### Community 14 - "Package Group"
Cohesion: 0.07
Nodes (34): eslintConfig, dependencies, next@16.4.6, react@19.3.0, react-dom@19.3.0, devDependencies, eslint@^9, eslint-config-next@16.4.6 (+26 more)

### Community 15 - "PurchaseContextCard.tsx"
Cohesion: 0.17
Nodes (19): DateTextInput(), commit(), DateTextInputProps, PurchaseContextCard(), PurchaseContextCardProps, PurchasePreviewDialog(), PurchasePreviewDialogProps, PurchaseReceiptsDialog() (+11 more)

### Community 16 - "auth.routes.js"
Cohesion: 0.13
Nodes (22): aiAssistantLimiter, clientIp(), createLimiter(), forgotPasswordLimiter, inviteValidateLimiter, loginLimiter, optionsFor(), { rateLimit, ipKeyGenerator } (+14 more)

### Community 17 - "dashboard/utils.ts"
Cohesion: 0.16
Nodes (27): fetchDashboardSnapshot(), ActivitySeed, addDays(), chartGeometry(), collectLowStockRows(), CustomRangeValidation, getActivityItems(), getDashboardKpis() (+19 more)

### Community 18 - "supplier.controller.js"
Cohesion: 0.16
Nodes (28): buildSupplierChanges(), cleanString(), createSupplier(), deleteSupplier(), findOwnedSupplier(), generateSupplierCode(), getNextSupplierCode(), getSupplierByCode() (+20 more)

### Community 19 - "Brand Controller"
Cohesion: 0.21
Nodes (24): cleanString(), ConflictError, createBrand(), escapeRegex(), findOwnedBrand(), getBrandById(), handleControllerError(), isTenantEnforced() (+16 more)

### Community 20 - "customer.service.ts"
Cohesion: 0.19
Nodes (19): AddCustomerPage(), AddCustomerForm(), loadCode(), Field(), SectionCard(), SelectShell(), load(), assertOk() (+11 more)

### Community 21 - "financials.js"
Cohesion: 0.16
Nodes (26): cleanString(), OpeningBalancePaymentConflictError, OpeningBalancePaymentNotFoundError, OpeningBalancePaymentValidationError, recordOpeningBalancePayment(), scopedFilter(), buildLegacyBalancePayment(), buildPaymentLabel() (+18 more)

### Community 22 - "supplier.service.ts"
Cohesion: 0.40
Nodes (12): load(), assertOk(), createSupplier(), deleteSupplier(), fetchSupplier(), formatDate(), readJson(), recordSupplierOpeningBalancePayment() (+4 more)

### Community 23 - "purchases/utils.ts"
Cohesion: 0.18
Nodes (20): formatStockWithPieces(), ProductPicker(), handleKeyDown(), selectProduct(), PurchaseDetailDialog(), PurchaseDetailDialogProps, PurchaseItemsTable(), PurchaseItemsTableProps (+12 more)

### Community 24 - "Supplier Detail Data"
Cohesion: 0.12
Nodes (24): DOT_CLASSES, SupplierActivityTimelineProps, MasterProfileRow, Purchase, PurchaseDelivery, PurchaseLine, PurchaseStatus, SupplierFinancials (+16 more)

### Community 25 - "session.service.js"
Cohesion: 0.17
Nodes (23): bcrypt, clearAuthCookies(), cookieOptions(), DUMMY_PASSWORD_HASH, login(), logout(), me(), refresh() (+15 more)

### Community 26 - "ai-assistant.service.js"
Cohesion: 0.12
Nodes (26): chatWithAssistant(), validate(), express, router, AiAssistantServiceError, buildPayload(), extractAssistantPayload(), extractReply() (+18 more)

### Community 27 - "create-owner.js"
Cohesion: 0.21
Nodes (10): bcrypt, main(), mongoose, normalizeEmail(), parseArgs(), path, runCreateOwner(), slugify() (+2 more)

### Community 28 - "inventory.controller.js"
Cohesion: 0.16
Nodes (22): adjustStock(), cleanString(), ConflictError, deleteStockMovement(), findOwnedMovement(), getMovements(), handleControllerError(), isTenantEnforced() (+14 more)

### Community 29 - "EditSupplierDialog.tsx"
Cohesion: 0.15
Nodes (12): EditSupplierDialog(), handleOpeningBalancePayment(), handleSubmit(), EditSupplierDialogProps, Field(), SelectShell(), toInput(), DropdownPosition (+4 more)

### Community 30 - "Invite Service"
Cohesion: 0.18
Nodes (20): acceptInvite(), bcrypt, businessIdFor(), createInvite(), listInvites(), revokeInvite(), validateInvite(), normalizeEmail() (+12 more)

### Community 31 - "CustomerOrdersLedger.tsx"
Cohesion: 0.21
Nodes (18): CustomerInvoices(), CustomerInvoicesProps, CustomerOrdersLedger(), CustomerOrdersLedgerProps, exportOrders(), FILTERS, PaymentFilter, CustomerPayments() (+10 more)

### Community 32 - "profile.ts"
Cohesion: 0.23
Nodes (13): CustomerAccountDossier(), CustomerAccountDossierProps, DetailRow(), TONE_CLASSES, CustomerNotes(), CustomerNotesProps, TONE_CLASSES, buildCustomerActivity() (+5 more)

### Community 33 - "brands/index.ts"
Cohesion: 0.05
Nodes (71): BrandsPage(), BrandAutocomplete(), handleKeyDown(), selectBrand(), BrandAutocompleteProps, DropdownPosition, BrandDetailDialog(), BrandDetailDialogProps (+63 more)

### Community 34 - "alert.service.ts"
Cohesion: 0.19
Nodes (17): load(), assertOk(), fetchAlerts(), JsonObject, numberOr(), ParsedFrame, readJson(), AlertCategory (+9 more)

### Community 35 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, bcryptjs@^2.4.3, cloudinary@^2.5.1, cookie-parser@^1.4.7, cors@^2.8.5, express@^4.21.2, helmet@^8.3.0, jsonwebtoken@^9.0.2 (+6 more)

### Community 36 - "n8n-auth.test.js"
Cohesion: 0.11
Nodes (10): brandSchema, mongoose, businessSchema, mongoose, cookieHeader(), loginAs(), request, cookieHeader() (+2 more)

### Community 37 - "alert-stream.test.js"
Cohesion: 0.17
Nodes (12): authFor(), createAuthenticatedUser(), frameOf(), fs, makeRequest(), makeResponse(), mongoose, openStream() (+4 more)

### Community 38 - "Payment Integrity Test"
Cohesion: 0.18
Nodes (15): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), customerPayload(), loginAs() (+7 more)

### Community 39 - "alert-events.service.js"
Cohesion: 0.11
Nodes (34): alertsStreamHandler(), accessTokenExpiresAtMs(), addToRegistry(), closeSessionsForUser(), closeSessionStreams(), closeStream(), crypto, ensureVersion() (+26 more)

### Community 40 - "SalesSummarySection.tsx"
Cohesion: 0.17
Nodes (15): catmullRomToBezierPath(), niceMaxFor(), SalesOverview(), SalesOverviewProps, RANGE_OPTIONS, SalesSummaryFilters(), SalesSummaryFiltersProps, SalesSummarySection() (+7 more)

### Community 41 - "SalesOrdersView.tsx"
Cohesion: 0.19
Nodes (14): SalesFilters(), SalesFiltersProps, STATUS_TABS, SalesOrdersHeader(), SalesOrdersHeaderProps, DateFilter, DateGroup, DraftOrderItemInput (+6 more)

### Community 42 - "OpeningBalancePaymentSection.tsx"
Cohesion: 0.23
Nodes (10): OPENING_BALANCE_PAYMENT_METHODS, formatDate(), formatRs(), newPaymentKey(), OpeningBalancePaymentSection(), handleSubmit(), OpeningBalancePaymentSectionProps, OpeningBalancePaymentInput (+2 more)

### Community 43 - "useAiAssistantChat.ts"
Cohesion: 0.16
Nodes (16): AiAssistantDrawer(), AiAssistantDrawerProps, AiAssistantChatContext, AiAssistantChatContextValue, AiAssistantProvider(), createInitialMessages(), createMessage(), useAiAssistantChatContext() (+8 more)

### Community 44 - "Tsconfig Group"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 45 - "Units Group"
Cohesion: 0.21
Nodes (20): orderedBaseQuantityOf(), receivedBaseQuantityOf(), assertPositiveQuantity(), CANONICAL_UNITS, cleanString(), convertPrice(), formatStock(), fromBasePieces() (+12 more)

### Community 46 - "profile-ui.tsx"
Cohesion: 0.18
Nodes (14): CustomerProfileSummary(), CustomerProfileSummaryProps, getCustomerFinancials(), BADGE_TONES, METRIC_SURFACES, PROFILE_BUTTON_QUIET, PROFILE_CARD, PROFILE_METRIC_GRID (+6 more)

### Community 47 - "Password Reset Service"
Cohesion: 0.23
Nodes (14): bcrypt, forgotPassword(), resetPassword(), isConfigured(), { Resend }, resendClient(), sendEmail(), consumePasswordResetToken() (+6 more)

### Community 48 - "customer.controller.js"
Cohesion: 0.14
Nodes (32): buildCustomerChanges(), CITIES, cleanString(), createCustomer(), CUSTOMER_TYPES, customerIdempotencyPayload(), customerResponse(), deleteCustomer() (+24 more)

### Community 49 - "alerts/utils.ts"
Cohesion: 0.09
Nodes (40): AlertItemCard(), ACTION_LABELS, CATEGORY_ICONS, CATEGORY_LABELS, CURRENCY_METRIC_KEYS, DATE_METRIC_KEYS, ENTITY_LABELS, METRIC_LABELS (+32 more)

### Community 50 - "customers/utils.ts"
Cohesion: 0.08
Nodes (24): CustomerFilters(), CustomerFiltersProps, handleDeleteCustomer(), CustomersFooter(), CustomersFooterProps, CustomersHeader(), CustomersHeaderProps, CustomersView() (+16 more)

### Community 51 - "opening-balance-payments.test.js"
Cohesion: 0.36
Nodes (11): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), loginAs(), payCustomer() (+3 more)

### Community 52 - "auth.service.ts"
Cohesion: 0.07
Nodes (40): ForgotPasswordPage(), metadata, LoginPage(), metadata, metadata, RegisterPage(), metadata, ResetPasswordPage() (+32 more)

### Community 53 - "dashboard/utils.test.ts"
Cohesion: 0.19
Nodes (17): DashboardKpis(), DashboardKpisProps, KpiCard(), DetailRow(), ProfitDetailDialog(), ProfitDetailDialogProps, rangeLabel(), formatNullableMoney() (+9 more)

### Community 54 - "Lifecycle Integrity Test"
Cohesion: 0.22
Nodes (10): cookieHeader(), createApiProduct(), createApiSupplier(), loginAs(), purchasePayload(), randomSuffix(), request, seedAuth() (+2 more)

### Community 55 - "SuppliersView.tsx"
Cohesion: 0.11
Nodes (17): DeleteSupplierDialog(), DeleteSupplierDialogProps, PAGE_SIZES, SuppliersFooter(), SuppliersFooterProps, SuppliersView(), applySupplierList(), confirmSupplierDelete() (+9 more)

### Community 56 - "Auth Api"
Cohesion: 0.14
Nodes (14): Auth API Contract, Auth Identity Model, Invite Role Rules, Auth OpenAPI Contract, Origin And Referer Check, Password Reset Flow, Auth Phase 3 Endpoints, Auth Rate Limits (+6 more)

### Community 57 - "CustomerProfile.tsx"
Cohesion: 0.16
Nodes (10): CustomerProfilePage(), CustomerProfile(), handleCreateSale(), handleRecordPayment(), CustomerProfileProps, ProfileTab, TABS, DeleteCustomerDialog() (+2 more)

### Community 58 - "auth.middleware.js"
Cohesion: 0.31
Nodes (11): businessIdFor(), canManage(), changeRole(), deactivateUser(), listUsers(), authenticate(), getAccessToken(), findActiveSessionBySid() (+3 more)

### Community 59 - "apiFetch"
Cohesion: 0.16
Nodes (24): PurchasesPage(), save(), PurchasesView(), applyUpdatedPurchase(), handleAction(), handleDeleteConfirm(), handleExport(), handlePaymentConfirm() (+16 more)

### Community 60 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, create-owner, dev, migrate:auth-tenancy, migrate:indexes, start, test, test:watch

### Community 61 - "customers/types.ts"
Cohesion: 0.20
Nodes (21): EMPTY_FORM, EditCustomerDialogProps, EditCustomerFormValues, CITY_OPTIONS, CUSTOMER_TYPE_OPTIONS, PAYMENT_TERMS_OPTIONS, ROUTE_OPTIONS, STATUS_OPTIONS (+13 more)

### Community 62 - "createBusiness"
Cohesion: 0.09
Nodes (32): app, mongoose, refreshSessionSchema, mongoose, userSchema, cookieHeader(), loginAs(), request (+24 more)

### Community 63 - "AddSupplierForm.tsx"
Cohesion: 0.22
Nodes (11): AddSupplierForm(), handleSubmit(), loadCode(), resetForm(), save(), EMPTY_FORM, Field(), FieldProps (+3 more)

### Community 64 - "upload.middleware.js"
Cohesion: 0.33
Nodes (5): multer@^1.4.5-lts.1, multer, storage, upload, multer

### Community 65 - "dashboard/types.ts"
Cohesion: 0.15
Nodes (24): useDashboard(), load(), loadSummary(), assertOk(), fetchSaleOrderSummary(), PERIODS, readJson(), apiFetchMock (+16 more)

### Community 66 - "Customer.js"
Cohesion: 0.10
Nodes (19): createCustomerRequest(), createProduct(), customerPayload(), randomSuffix(), request, customerSeed(), seedCustomer(), createProduct() (+11 more)

### Community 67 - "backend/package.json"
Cohesion: 0.18
Nodes (12): zod@^4.6.7, devDependencies, jest@^30.5.2, nodemon@^3.1.9, supertest@^7.3.2, main, name, private (+4 more)

### Community 68 - "inventory/page.tsx"
Cohesion: 0.06
Nodes (44): AdjustStockPanelProps, Direction, InventoryEmptyState(), InventoryEmptyStateProps, InventoryKpis(), InventoryKpisProps, FILTERS, MOVEMENT_BADGE_CLASS (+36 more)

### Community 69 - "Supplier Financials Test"
Cohesion: 0.33
Nodes (10): cookieHeader(), createProduct(), createPurchase(), createSupplier(), item(), loginAs(), purchasePayload(), randomSuffix() (+2 more)

### Community 70 - "sales-orders/utils.ts"
Cohesion: 0.13
Nodes (17): priced(), SalesKpis(), SalesKpisProps, handleExport(), downloadCsv(), escapeCsv(), filterOrders(), getSalesKpis() (+9 more)

### Community 71 - "AlertsProvider.tsx"
Cohesion: 0.18
Nodes (12): inter, jetbrainsMono, metadata, RootLayout(), AlertsContext, AlertsContextValue, AlertsProvider(), emptyStreamState() (+4 more)

### Community 72 - "stock-integrity.test.js"
Cohesion: 0.25
Nodes (7): moveCount(), movementsFor(), productApiPayload(), randomSku(), request, seedProduct(), seedSupplier()

### Community 73 - "apiFetch"
Cohesion: 0.16
Nodes (20): AdjustStockPanel(), changeDirection(), changeQuantity(), changeUnit(), clampQuantity(), handleSubmit(), stepQuantity(), adjustStock() (+12 more)

### Community 74 - "migrate-indexes.js"
Cohesion: 0.18
Nodes (20): ALERT_INDEXES, databaseNameFromUri(), describeIndexOptions(), findCompoundUniqueIndex(), findOldGlobalUniqueIndex(), getIndexes(), main(), mongoose (+12 more)

### Community 75 - "Customer Financials Test"
Cohesion: 0.35
Nodes (9): cookieHeader(), createCustomer(), createProduct(), createSale(), customerPayload(), loginAs(), randomSuffix(), request (+1 more)

### Community 76 - "AlertsView.tsx"
Cohesion: 0.38
Nodes (7): NotificationsPage(), AlertsHeader(), AlertsList(), AlertsView(), useAlerts(), formatAlertCount(), formatAlertTime()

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
Cohesion: 0.17
Nodes (15): formatNumber(), formatRs(), DashboardPage(), CriticalLowStock(), DashboardQuickActions(), DashboardView(), DataSourceStrip(), ICON (+7 more)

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

### Community 86 - "OrderFormDialog.tsx"
Cohesion: 0.14
Nodes (17): CustomerAutocomplete(), handleKeyDown(), selectCustomer(), CustomerAutocompleteProps, EditableItem, emptyItem(), addItem(), OrderFormDialogProps (+9 more)

### Community 87 - "app.js"
Cohesion: 0.21
Nodes (10): allowedOrigins, cookieParser, cors, express, helmet, errorHandler(), createCustomer(), customerPayload() (+2 more)

### Community 88 - "EditCustomerDialog"
Cohesion: 0.25
Nodes (10): handleSubmit(), resetForm(), EditCustomerDialog(), handleOpeningBalancePayment(), handleSubmit(), Field(), SelectShell(), toInput() (+2 more)

### Community 89 - "suppliers/types.ts"
Cohesion: 0.14
Nodes (26): PAYABLE_TABS, SupplierFilters(), SupplierFiltersProps, SupplierKpis(), SupplierKpisProps, EMPTY_SUMMARY, GRACE_DAY_OPTIONS, HUB_OPTIONS (+18 more)

### Community 90 - "product-inventory-tenant.test.js"
Cohesion: 0.29
Nodes (8): mongoose, stockMovementSchema, cookieHeader(), createProductAs(), loginAs(), mongoose, request, seedTwoBusinesses()

### Community 91 - "Readme Group"
Cohesion: 0.25
Nodes (8): First Owner Bootstrap Contract, Auth Phase 8 Deferrals, Auth Foundation Phase 2, First Owner Bootstrap, Backend Phase 8 Deferrals, Backend Rollout Flags, Backend StockFlow API, Test Database Guard

### Community 92 - "OrderFormDialog"
Cohesion: 0.16
Nodes (17): status(), EditOrderDialog(), EditOrderDialogProps, NewOrderDialog(), NewOrderDialogProps, canonicalSalePrice(), OrderFormDialog(), applyExactProductMatch() (+9 more)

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

### Community 98 - "middlewares.test.js"
Cohesion: 0.25
Nodes (9): requireRole(), allowedOrigins(), checkOrigin(), requestOrigin(), UNSAFE_METHODS, express, { ipKeyGenerator }, request (+1 more)

### Community 99 - "n8n-auth.middleware.js"
Cohesion: 0.25
Nodes (13): enforceTenantAuth(), hasValidBusinessContext(), isEnabled(), requireRoleWhenEnforced(), authenticateN8nService(), crypto, enforceTenantAuthOrN8n(), getProvidedSecret() (+5 more)

### Community 100 - "server.js"
Cohesion: 0.16
Nodes (11): connectDB(), mongoose, isPlaceholder(), REQUIRED_SECRETS, validateAuthEnv(), http, path, startServer() (+3 more)

### Community 101 - "AppShell"
Cohesion: 0.19
Nodes (13): AppShell(), intelligenceMenu, mainMenu, NavGroup(), NavItem, roleLabel(), SidebarIcon(), sidebarIcons (+5 more)

### Community 102 - "Customers Api"
Cohesion: 0.33
Nodes (6): Customers API Contract, Customer Create Rules, Customer DTO, Customer Ledger Code, Customer Phone Normalization, Customer Update Preservation

### Community 103 - "alert-engine.test.js"
Cohesion: 0.17
Nodes (10): makeCustomer(), makeProduct(), makePurchase(), makeSale(), makeSupplier(), mongoose, nextSuffix(), NOW (+2 more)

### Community 104 - "ReceivePurchaseDialog.tsx"
Cohesion: 0.31
Nodes (8): initialValues(), itemKey(), ReceivedValues, ReceivePurchaseDialog(), handleSubmit(), receiveAll(), ReceivePurchaseDialogProps, PurchaseReceiveInput

### Community 105 - "CreatePurchaseView"
Cohesion: 0.24
Nodes (18): availableStock(), CreatePurchaseView(), addProductRow(), handleBarcodeScan(), handleProductSelect(), handlePurchaseDateChange(), handleRemoveItem(), handleSupplierQueryChange() (+10 more)

### Community 106 - "proxy.ts"
Cohesion: 0.47
Nodes (5): config, hasAuthCookie(), isPublicPath(), proxy(), PUBLIC_PATHS

### Community 107 - "SuppliersTable.tsx"
Cohesion: 0.31
Nodes (7): SupplierActionsMenu(), SupplierActionsMenuProps, PayableCell(), SuppliersTable(), SuppliersTableProps, getRowClasses(), getStatusClasses()

### Community 108 - "fetchInventoryProducts"
Cohesion: 0.33
Nodes (8): load(), fetchInventoryProducts(), usePurchaseLookups(), loadProducts(), loadSuppliers(), load(), loadProducts(), fetchSuppliers()

### Community 109 - "templates.js"
Cohesion: 0.61
Nodes (7): APP_URL(), escapeHtml(), formatDate(), invitationEmail(), layout(), passwordChangedEmail(), passwordResetEmail()

### Community 110 - "lifecycle.js"
Cohesion: 0.40
Nodes (4): PURCHASE_FLOW, PURCHASE_STATUSES, SALE_FLOW, SALE_STATUSES

### Community 111 - "Suppliers Api"
Cohesion: 0.40
Nodes (5): Supplier Code Generator, Suppliers API Contract, Supplier DTO, Supplier Product ID Pruning, Supplier Update Preservation

### Community 112 - "phase6b-tenant.test.js"
Cohesion: 0.46
Nodes (7): cookieHeader(), createCustomer(), createProduct(), createSupplier(), loginAs(), request, seed()

### Community 113 - "Project Memory"
Cohesion: 0.40
Nodes (5): Auth Phases 1 And 2, Invite Only Registration, JWT Refresh Session Lifecycle, Phase 8 Auth Deferrals, Auth And Tenant Rollout Flags

### Community 115 - "subscribeAlertsStream"
Cohesion: 0.36
Nodes (7): integerOr(), parseFrame(), subscribeAlertsStream(), connect(), notifyClose(), processFrame(), scheduleReconnect()

### Community 116 - "Implementation Progress"
Cohesion: 0.50
Nodes (4): Conditional Role Authorization, Lifecycle Transition Rules, Phase 4 Sales And Purchase Lifecycle Integrity, Tenant Fail Closed

### Community 117 - "ProductAutocomplete.tsx"
Cohesion: 0.32
Nodes (6): DropdownPosition, formatPrice(), ProductAutocomplete(), handleKeyDown(), selectProduct(), ProductAutocompleteProps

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 690 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `handleSubmit()` connect `OrderFormDialog` to `units.ts`?**
  _High betweenness centrality (0.436) - this node is a cross-community bridge._
- **What connects `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization` to the rest of the system?**
  _79 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `customers/utils.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1402116402116402 - nodes in this community are weakly interconnected._
- **Why does `status()` connect `OrderFormDialog` to `alert-engine.test.js`?**
  _High betweenness centrality (0.435) - this node is a cross-community bridge._
- **Should `SupplierDetailPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14814814814814814 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Movement Deletion Contract` and `Compensating Stock Movement Reversal`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Public Business API Decision` and `Brands Enforce Tenant Auth`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._