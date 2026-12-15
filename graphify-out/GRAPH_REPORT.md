# Graph Report - inv_system  (2026-12-15)

## Corpus Check
- 368 files · ~242,789 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .example 1, .ico 1)

## Summary
- 2877 nodes · 8215 edges · 134 communities (123 shown, 11 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 313 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fd777cb6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- customers/utils.ts
- SupplierPurchaseLedger.tsx
- Purchase Controller
- SaleOrder.js
- Sale Order Controller
- sale-summary.service.js
- n8n-create.test.js
- alert-engine.test.js
- units.ts
- purchase-form.ts
- Sales Orders View
- react
- Product Controller
- units.ts
- Package Group
- PurchaseFormSummary.tsx
- auth.routes.js
- dashboard/utils.ts
- supplier.controller.js
- app.js
- AddCustomerForm.tsx
- financials.js
- apiFetch
- ReceivePurchaseDialog.tsx
- Supplier Detail Data
- session.service.js
- ai-assistant.service.js
- auth.js
- inventory.controller.js
- EditSupplierDialog
- Invite Service
- CustomerOrdersLedger.tsx
- profile.ts
- brands/index.ts
- alert.service.ts
- dependencies
- supplier-form.ts
- alert-stream.test.js
- Payment Integrity Test
- alert-events.service.js
- SalesSummarySection.tsx
- SalesOrdersView.tsx
- OpeningBalancePaymentSection.tsx
- ai-assistant/types.ts
- Tsconfig Group
- Units Group
- AlertItemCard.tsx
- Password Reset Service
- customer.controller.js
- alerts/utils.ts
- customers/utils.ts
- financials.js
- auth.service.ts
- dashboard/utils.test.ts
- Lifecycle Integrity Test
- SuppliersView.tsx
- Auth Api
- CustomerProfile.tsx
- auth.middleware.js
- PurchasesView.tsx
- scripts
- customers/types.ts
- createBusiness
- next
- upload.middleware.js
- PurchaseItemsTable.tsx
- Customer.js
- customer-form.ts
- inventory/page.tsx
- Supplier Financials Test
- sales-orders/utils.ts
- useAuthContext
- stock-integrity.test.js
- inventory/page.tsx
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
- EditCustomerDialog.tsx
- suppliers/types.ts
- ai-assistant.test.js
- Readme Group
- migrate-auth-tenancy.js
- setup-dotenv.test.js
- Project Memory
- Brands Api
- Implementation Progress
- backend/package.json
- fetchInventoryProducts
- RegisterView.tsx
- n8n-auth.test.js
- AppShell
- Customers Api
- layout.tsx
- SupplierDetailPage.tsx
- CreatePurchaseView.tsx
- proxy.ts
- suppliers/utils.ts
- PurchaseFormMockView.tsx
- scripts
- lifecycle.js
- Suppliers Api
- DashboardPreview.tsx
- Project Memory
- Agents Group
- subscribeAlertsStream
- Implementation Progress
- dependencies
- disconnectTestDB
- express-rate-limit
- ai-assistant.service.ts
- resend
- n8n-purchase-create.test.js
- Customer
- sales-orders/types.ts
- Window Group
- Globe Group
- Next Group
- Project Memory
- File Group
- Vercel Group
- Readme Group
- Project Memory

## God Nodes (most connected - your core abstractions)
1. `react` - 91 edges
2. `apiFetch()` - 73 edges
3. `mongoose` - 45 edges
4. `next` - 40 edges
5. `CreatePurchaseView()` - 38 edges
6. `SalesOrdersView()` - 37 edges
7. `AppShell()` - 37 edges
8. `PurchasesView()` - 36 edges
9. `connectTestDB()` - 36 edges
10. `publishAlertsChanged()` - 35 edges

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

## Communities (134 total, 11 thin omitted)

### Community 0 - "customers/utils.ts"
Cohesion: 0.14
Nodes (22): CustomerActionsMenu(), CustomerActionsMenuProps, CustomerKpis(), CustomerKpisProps, CustomersTable(), CustomersTableProps, OutstandingCell(), DeleteCustomerDialogProps (+14 more)

### Community 1 - "SupplierPurchaseLedger.tsx"
Cohesion: 0.25
Nodes (7): PROFILE_BUTTON_SECONDARY, FILTERS, STATUS_TONES, StatusFilter, SupplierPurchaseLedgerProps, Purchase, PurchaseStatus

### Community 2 - "Purchase Controller"
Cohesion: 0.11
Nodes (51): applyStockReceipt(), basePurchasePrice(), buildPurchaseChanges(), clamp(), cleanString(), ConflictError, createPurchase(), createReceiptEntry() (+43 more)

### Community 3 - "SaleOrder.js"
Cohesion: 0.08
Nodes (35): customerSchema, mongoose, mongoose, paymentRecordSchema, paymentRecordsField, mongoose, purchaseItemSchema, purchaseReceiptSchema (+27 more)

### Community 4 - "Sale Order Controller"
Cohesion: 0.14
Nodes (43): applyStockAdjustments(), buildOrderChanges(), clamp(), cleanString(), ConflictError, createSaleOrder(), customerIdOf(), deleteSaleOrder() (+35 more)

### Community 5 - "sale-summary.service.js"
Cohesion: 0.14
Nodes (24): getSaleOrderSummary(), buildOutstandingPipeline(), buildRangePipeline(), buildSaleSummary(), getSaleSummaryTimeZone(), money(), mongoose, netSalesExpression() (+16 more)

### Community 6 - "n8n-create.test.js"
Cohesion: 0.13
Nodes (13): apiIdempotencyRecordSchema, IDEMPOTENCY_SCOPES, IDEMPOTENCY_STATUSES, mongoose, cookieHeader(), loginAs(), mongoose, request (+5 more)

### Community 7 - "alert-engine.test.js"
Cohesion: 0.08
Nodes (41): alertQuerySchema, listAlertsHandler(), { z }, express, router, compareAlerts(), dedupeKey(), listAlerts() (+33 more)

### Community 8 - "units.ts"
Cohesion: 0.06
Nodes (58): StockUnit, AddProductForm(), resetForm(), setPrice(), setPriceUnit(), submit(), AddProductPage(), blankForm() (+50 more)

### Community 9 - "purchase-form.ts"
Cohesion: 0.07
Nodes (56): normalizeUnit(), toBasePieces(), Props, PurchaseFormCard(), InnerProps, PurchaseFormCardInner(), handleAddProduct(), handleBarcodeScan() (+48 more)

### Community 10 - "Sales Orders View"
Cohesion: 0.19
Nodes (21): SalesOrdersPage(), SalesOrdersView(), handleCancelConfirm(), handleCreateOrder(), handleDeleteOrder(), handleRecordPayment(), handleUpdateOrder(), loadData() (+13 more)

### Community 11 - "react"
Cohesion: 0.14
Nodes (16): RecentOrders(), RecentOrdersProps, CancelOrderDialog(), CancelOrderDialogProps, DeleteOrderDialog(), DeleteOrderDialogProps, OrderActionsMenu(), OrderActionsMenuProps (+8 more)

### Community 12 - "Product Controller"
Cohesion: 0.16
Nodes (28): ensureCloudinaryConfigured(), getCloudinaryConfig(), buildProductMovement(), canonicalPriceFromBody(), ConflictError, createProduct(), deleteProduct(), destroyCloudinaryImage() (+20 more)

### Community 13 - "units.ts"
Cohesion: 0.08
Nodes (41): CANONICAL_PRICE_DECIMALS, convertPrice(), formatStockWithPieces(), fromBasePieces(), parseMoneyInput(), PIECES_PER_UNIT, priceForUnit(), pricePerPiece() (+33 more)

### Community 14 - "Package Group"
Cohesion: 0.12
Nodes (22): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.4.6, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/node@^20, @types/react@^19 (+14 more)

### Community 15 - "PurchaseFormSummary.tsx"
Cohesion: 0.20
Nodes (13): Props, PurchaseFormSummary(), DateTextInput(), commit(), DateTextInputProps, PurchaseContextCard(), PurchaseContextCardProps, SupplierAutocomplete() (+5 more)

### Community 16 - "auth.routes.js"
Cohesion: 0.09
Nodes (29): me(), allowedOrigins(), checkOrigin(), requestOrigin(), UNSAFE_METHODS, aiAssistantLimiter, clientIp(), createLimiter() (+21 more)

### Community 17 - "dashboard/utils.ts"
Cohesion: 0.16
Nodes (29): formatRs(), fetchDashboardSnapshot(), PERIODS, ActivitySeed, addDays(), chartGeometry(), collectLowStockRows(), CustomRangeValidation (+21 more)

### Community 18 - "supplier.controller.js"
Cohesion: 0.17
Nodes (28): buildSupplierChanges(), cleanString(), createSupplier(), deleteSupplier(), findOwnedSupplier(), generateSupplierCode(), getNextSupplierCode(), getSupplierByCode() (+20 more)

### Community 19 - "app.js"
Cohesion: 0.12
Nodes (15): allowedOrigins, cookieParser, cors, express, helmet, errorHandler(), router, router (+7 more)

### Community 20 - "AddCustomerForm.tsx"
Cohesion: 0.25
Nodes (11): AddCustomerPage(), AddCustomerForm(), handleSubmit(), loadCode(), resetForm(), EMPTY_FORM, Field(), SectionCard() (+3 more)

### Community 21 - "financials.js"
Cohesion: 0.16
Nodes (26): cleanString(), OpeningBalancePaymentConflictError, OpeningBalancePaymentNotFoundError, OpeningBalancePaymentValidationError, recordOpeningBalancePayment(), scopedFilter(), buildLegacyBalancePayment(), buildPaymentLabel() (+18 more)

### Community 22 - "apiFetch"
Cohesion: 0.19
Nodes (23): apiFetch(), isAuthEndpoint(), isBrowser(), isPublicAuthPath(), redirectToExpiredSession(), refreshSession(), AddSupplierForm(), handleSubmit() (+15 more)

### Community 23 - "ReceivePurchaseDialog.tsx"
Cohesion: 0.24
Nodes (9): clampWhole(), initialValues(), itemKey(), ReceivedNowValues, ReceivePurchaseDialog(), receiveAll(), ReceivePurchaseDialogProps, PurchaseReceiveInput (+1 more)

### Community 24 - "Supplier Detail Data"
Cohesion: 0.12
Nodes (22): DOT_CLASSES, SupplierActivityTimelineProps, SupplierMasterProfileProps, MasterProfileRow, PurchaseDelivery, PurchaseLine, SupplierInvoiceRow, SupplierPaymentRow (+14 more)

### Community 25 - "session.service.js"
Cohesion: 0.17
Nodes (25): bcrypt, clearAuthCookies(), cookieOptions(), DUMMY_PASSWORD_HASH, login(), logout(), refresh(), setAuthCookies() (+17 more)

### Community 26 - "ai-assistant.service.js"
Cohesion: 0.14
Nodes (25): AiAssistantServiceError, extractAssistantPayload(), extractReply(), getTimeoutMs(), isLocalDevelopmentEnv(), isLocalDevelopmentHost(), logWebhookEvent(), normalizeAssistantResponse() (+17 more)

### Community 27 - "auth.js"
Cohesion: 0.10
Nodes (25): bcrypt, main(), mongoose, normalizeEmail(), parseArgs(), path, runCreateOwner(), slugify() (+17 more)

### Community 28 - "inventory.controller.js"
Cohesion: 0.17
Nodes (20): adjustStock(), cleanString(), ConflictError, deleteStockMovement(), findOwnedMovement(), getMovements(), handleControllerError(), isTenantEnforced() (+12 more)

### Community 29 - "EditSupplierDialog"
Cohesion: 0.17
Nodes (9): EditSupplierDialog(), handleOpeningBalancePayment(), handleSubmit(), Field(), SelectShell(), toInput(), ProductMultiSelect(), handleKeyDown() (+1 more)

### Community 30 - "Invite Service"
Cohesion: 0.18
Nodes (19): acceptInvite(), bcrypt, businessIdFor(), createInvite(), listInvites(), revokeInvite(), validateInvite(), normalizeEmail() (+11 more)

### Community 31 - "CustomerOrdersLedger.tsx"
Cohesion: 0.19
Nodes (18): priceBasisLabel(), CustomerInvoices(), CustomerInvoicesProps, CustomerOrdersLedger(), CustomerOrdersLedgerProps, exportOrders(), FILTERS, PaymentFilter (+10 more)

### Community 32 - "profile.ts"
Cohesion: 0.16
Nodes (20): CustomerAccountDossier(), CustomerAccountDossierProps, DetailRow(), TONE_CLASSES, CustomerNotes(), CustomerNotesProps, TONE_CLASSES, CustomerProfileSummary() (+12 more)

### Community 33 - "brands/index.ts"
Cohesion: 0.05
Nodes (71): BrandsPage(), BrandAutocomplete(), handleKeyDown(), selectBrand(), BrandAutocompleteProps, DropdownPosition, BrandDetailDialog(), BrandDetailDialogProps (+63 more)

### Community 34 - "alert.service.ts"
Cohesion: 0.15
Nodes (23): AlertsContext, AlertsContextValue, AlertsProvider(), load(), emptyStreamState(), instanceFromEventId(), StreamState, assertOk() (+15 more)

### Community 35 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, bcryptjs@^2.4.3, cloudinary@^2.5.1, cookie-parser@^1.4.7, cors@^2.8.5, express@^4.21.2, helmet@^8.3.0, jsonwebtoken@^9.0.2 (+6 more)

### Community 36 - "supplier-form.ts"
Cohesion: 0.15
Nodes (27): FieldError(), FieldLabel(), Props, SupplierFormCard(), handleSubmit(), loadProducts(), onText(), setField() (+19 more)

### Community 37 - "alert-stream.test.js"
Cohesion: 0.13
Nodes (13): authFor(), frameOf(), fs, makeRequest(), makeResponse(), mongoose, openStream(), parseFrames() (+5 more)

### Community 38 - "Payment Integrity Test"
Cohesion: 0.18
Nodes (15): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), customerPayload(), loginAs() (+7 more)

### Community 39 - "alert-events.service.js"
Cohesion: 0.07
Nodes (42): isPlaceholder(), REQUIRED_SECRETS, validateAuthEnv(), alertsStreamHandler(), startServer(), accessTokenExpiresAtMs(), addToRegistry(), cleanupStream() (+34 more)

### Community 40 - "SalesSummarySection.tsx"
Cohesion: 0.16
Nodes (16): formatCompactRs(), catmullRomToBezierPath(), niceMaxFor(), SalesOverview(), SalesOverviewProps, RANGE_OPTIONS, SalesSummaryFilters(), SalesSummaryFiltersProps (+8 more)

### Community 41 - "SalesOrdersView.tsx"
Cohesion: 0.17
Nodes (13): SalesFilters(), SalesFiltersProps, STATUS_TABS, SalesKpis(), SalesKpisProps, SalesOrdersHeader(), SalesOrdersHeaderProps, DATE_OPTIONS (+5 more)

### Community 42 - "OpeningBalancePaymentSection.tsx"
Cohesion: 0.24
Nodes (9): OPENING_BALANCE_PAYMENT_METHODS, formatDate(), formatRs(), newPaymentKey(), OpeningBalancePaymentSection(), handleSubmit(), OpeningBalancePaymentSectionProps, OpeningBalancePaymentKind (+1 more)

### Community 43 - "ai-assistant/types.ts"
Cohesion: 0.09
Nodes (32): AiAssistantDrawer(), AiAssistantDrawerProps, AiAssistantChatContext, AiAssistantChatContextValue, useAiAssistantChatContext(), useAiAssistantChat(), AiAssistantCustomerFormSubmission, AiAssistantFormSubmission (+24 more)

### Community 44 - "Tsconfig Group"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 45 - "Units Group"
Cohesion: 0.20
Nodes (21): orderedBaseQuantityOf(), receivedBaseQuantityOf(), receivingProgress(), assertPositiveQuantity(), CANONICAL_UNITS, cleanString(), convertPrice(), formatStock() (+13 more)

### Community 46 - "AlertItemCard.tsx"
Cohesion: 0.15
Nodes (19): AlertItemCard(), ACTION_LABELS, CATEGORY_ICONS, CATEGORY_LABELS, CURRENCY_METRIC_KEYS, DATE_METRIC_KEYS, ENTITY_LABELS, METRIC_LABELS (+11 more)

### Community 47 - "Password Reset Service"
Cohesion: 0.18
Nodes (20): bcrypt, forgotPassword(), resetPassword(), APP_URL(), escapeHtml(), formatDate(), invitationEmail(), layout() (+12 more)

### Community 48 - "customer.controller.js"
Cohesion: 0.06
Nodes (67): cleanString(), ConflictError, createBrand(), escapeRegex(), findOwnedBrand(), getBrandById(), handleControllerError(), isTenantEnforced() (+59 more)

### Community 49 - "alerts/utils.ts"
Cohesion: 0.14
Nodes (21): AlertMetric, CATEGORY_METRIC_PRIORITY, CATEGORY_VALUES, ENTITY_VALUES, formatCurrency(), formatMetricNumber(), formatMetricValue(), formatPercentage() (+13 more)

### Community 50 - "customers/utils.ts"
Cohesion: 0.10
Nodes (16): CustomerFilters(), handleDeleteCustomer(), CustomersFooter(), CustomersFooterProps, CustomersHeader(), CustomersHeaderProps, CustomersView(), confirmCustomerDelete() (+8 more)

### Community 51 - "financials.js"
Cohesion: 0.23
Nodes (18): evaluateCustomerCreditLimit(), nonNegativeMoney(), aggregateCustomerFinancials(), aggregateSupplierFinancials(), deriveCustomerFinancialSummary(), deriveSupplierFinancialSummary(), mongoose, nonNegativeMoney() (+10 more)

### Community 52 - "auth.service.ts"
Cohesion: 0.16
Nodes (17): AuthContext, AuthContextValue, AuthProvider(), loadInvite(), acceptInvite(), ApiError, getMe(), login() (+9 more)

### Community 53 - "dashboard/utils.test.ts"
Cohesion: 0.14
Nodes (21): DashboardKpis(), DashboardKpisProps, KpiCard(), DetailRow(), ProfitDetailDialog(), ProfitDetailDialogProps, rangeLabel(), apiFetchMock (+13 more)

### Community 54 - "Lifecycle Integrity Test"
Cohesion: 0.22
Nodes (10): cookieHeader(), createApiProduct(), createApiSupplier(), loginAs(), purchasePayload(), randomSuffix(), request, seedAuth() (+2 more)

### Community 55 - "SuppliersView.tsx"
Cohesion: 0.14
Nodes (11): SuppliersPage(), SuppliersView(), applySupplierList(), confirmSupplierDelete(), handleExport(), handleSupplierSaved(), load(), downloadCsv() (+3 more)

### Community 56 - "Auth Api"
Cohesion: 0.14
Nodes (14): Auth API Contract, Auth Identity Model, Invite Role Rules, Auth OpenAPI Contract, Origin And Referer Check, Password Reset Flow, Auth Phase 3 Endpoints, Auth Rate Limits (+6 more)

### Community 57 - "CustomerProfile.tsx"
Cohesion: 0.16
Nodes (11): CustomerProfilePage(), CustomerPayments(), CustomerProfile(), handleCreateSale(), handleRecordPayment(), CustomerProfileProps, ProfileTab, TABS (+3 more)

### Community 58 - "auth.middleware.js"
Cohesion: 0.31
Nodes (11): businessIdFor(), canManage(), changeRole(), deactivateUser(), listUsers(), authenticate(), getAccessToken(), findActiveSessionBySid() (+3 more)

### Community 59 - "PurchasesView.tsx"
Cohesion: 0.07
Nodes (58): PurchasesPage(), DeletePurchaseDialog(), DeletePurchaseDialogProps, ActionDef, actionsForStatus(), PurchaseActionsMenu(), PurchaseActionsMenuProps, PurchaseDetailDialog() (+50 more)

### Community 60 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, create-owner, dev, migrate:auth-tenancy, migrate:indexes, start, test, test:watch

### Community 61 - "customers/types.ts"
Cohesion: 0.13
Nodes (26): CustomerFiltersProps, BALANCE_TABS, CITY_OPTIONS, CUSTOMER_TYPE_OPTIONS, PAYMENT_TERMS_OPTIONS, ROUTE_FILTER_OPTIONS, ROUTE_OPTIONS, SORT_OPTIONS (+18 more)

### Community 62 - "createBusiness"
Cohesion: 0.09
Nodes (30): app, http, path, cookieHeader(), loginAs(), request, seed(), createAuthenticatedUser() (+22 more)

### Community 63 - "next"
Cohesion: 0.21
Nodes (11): ForgotPasswordPage(), metadata, metadata, ResetPasswordPage(), DashboardPreview(), ForgotPasswordForm(), ForgotPasswordView(), ResetPasswordView() (+3 more)

### Community 64 - "upload.middleware.js"
Cohesion: 0.33
Nodes (5): multer@^1.4.5-lts.1, multer, storage, upload, multer

### Community 65 - "PurchaseItemsTable.tsx"
Cohesion: 0.21
Nodes (11): PurchaseItemsTable(), PurchaseItemsTableProps, PurchasePreviewDialog(), PurchasePreviewDialogProps, UNIT_OPTIONS, PurchaseLineItem, calculateLineTotal(), calculatePurchaseTotals() (+3 more)

### Community 66 - "Customer.js"
Cohesion: 0.09
Nodes (21): mongoose, productSchema, createCustomerRequest(), createProduct(), customerPayload(), randomSuffix(), request, customerSeed() (+13 more)

### Community 67 - "customer-form.ts"
Cohesion: 0.16
Nodes (26): CustomerFormCard(), handleSubmit(), onText(), setField(), FieldError(), FieldLabel(), Props, AiAssistantCustomerFormUi (+18 more)

### Community 68 - "inventory/page.tsx"
Cohesion: 0.08
Nodes (28): AdjustStockPanelProps, Direction, FILTERS, MOVEMENT_BADGE_CLASS, MOVEMENT_ROW_CLASS, MovementFilter, MovementsLedgerProps, SEVERITY_ORDER (+20 more)

### Community 69 - "Supplier Financials Test"
Cohesion: 0.33
Nodes (10): cookieHeader(), createProduct(), createPurchase(), createSupplier(), item(), loginAs(), purchasePayload(), randomSuffix() (+2 more)

### Community 70 - "sales-orders/utils.ts"
Cohesion: 0.16
Nodes (14): priced(), handleExport(), StatusTab, downloadCsv(), escapeCsv(), filterOrders(), getSalesKpis(), getStatusCounts() (+6 more)

### Community 71 - "useAuthContext"
Cohesion: 0.39
Nodes (5): LoginPage(), metadata, useAuthContext(), LoginForm(), LoginView()

### Community 72 - "stock-integrity.test.js"
Cohesion: 0.25
Nodes (7): moveCount(), movementsFor(), productApiPayload(), randomSku(), request, seedProduct(), seedSupplier()

### Community 73 - "inventory/page.tsx"
Cohesion: 0.10
Nodes (30): AdjustStockPanel(), changeDirection(), changeQuantity(), changeUnit(), clampQuantity(), handleSubmit(), stepQuantity(), InventoryEmptyState() (+22 more)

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
Nodes (22): createCustomer(), acquireRecoveryLease(), canonicalize(), cleanString(), crypto, executeIdempotentCreate(), findDomainResource(), getIdempotencyKey() (+14 more)

### Community 81 - "dashboard/types.ts"
Cohesion: 0.11
Nodes (30): DashboardPage(), CriticalLowStock(), DashboardQuickActions(), DashboardView(), DataSourceStrip(), ICON, OperationalActivity(), TONE_CLASS (+22 more)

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
Cohesion: 0.12
Nodes (22): status(), CustomerAutocomplete(), handleKeyDown(), selectCustomer(), EditOrderDialog(), EditOrderDialogProps, NewOrderDialog(), NewOrderDialogProps (+14 more)

### Community 87 - "app.js"
Cohesion: 0.16
Nodes (15): brandSchema, mongoose, createCustomer(), customerPayload(), randomSuffix(), request, connectTestDB(), databaseNameFromUri() (+7 more)

### Community 88 - "EditCustomerDialog.tsx"
Cohesion: 0.22
Nodes (18): EditCustomerDialog(), handleOpeningBalancePayment(), handleSubmit(), EditCustomerDialogProps, EditCustomerFormValues, Field(), SelectShell(), toInput() (+10 more)

### Community 89 - "suppliers/types.ts"
Cohesion: 0.15
Nodes (26): EMPTY_FORM, Field(), FieldProps, SectionCard(), EditSupplierDialogProps, PAYABLE_TABS, SupplierFiltersProps, GRACE_DAY_OPTIONS (+18 more)

### Community 90 - "ai-assistant.test.js"
Cohesion: 0.11
Nodes (26): chatWithAssistant(), validate(), express, buildPayload(), aiAssistantChatSchema, customerFormSubmissionSchema, customerFormSubmissionValuesSchema, formSubmissionSchema (+18 more)

### Community 91 - "Readme Group"
Cohesion: 0.25
Nodes (8): First Owner Bootstrap Contract, Auth Phase 8 Deferrals, Auth Foundation Phase 2, First Owner Bootstrap, Backend Phase 8 Deferrals, Backend Rollout Flags, Backend StockFlow API, Test Database Guard

### Community 92 - "migrate-auth-tenancy.js"
Cohesion: 0.17
Nodes (15): applyBackfill(), collectCounts(), databaseNameFromUri(), main(), missingBusinessIdFilter(), mongoose, parseArgs(), path (+7 more)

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

### Community 97 - "backend/package.json"
Cohesion: 0.18
Nodes (12): zod@^4.6.7, devDependencies, jest@^30.5.2, nodemon@^3.1.9, supertest@^7.3.2, main, name, private (+4 more)

### Community 98 - "fetchInventoryProducts"
Cohesion: 0.29
Nodes (9): fetchInventoryProducts(), usePurchaseLookups(), loadProducts(), loadSuppliers(), useProductLookup(), load(), useSupplierProducts(), loadProducts() (+1 more)

### Community 99 - "RegisterView.tsx"
Cohesion: 0.39
Nodes (8): metadata, RegisterPage(), InviteRegisterForm(), RegisterView(), ResetPasswordForm(), doPasswordsMatch(), isPasswordValid(), passwordStrength()

### Community 100 - "n8n-auth.test.js"
Cohesion: 0.24
Nodes (3): cookieHeader(), loginAs(), request

### Community 101 - "AppShell"
Cohesion: 0.23
Nodes (11): AppShell(), intelligenceMenu, mainMenu, NavGroup(), NavItem, roleLabel(), SidebarIcon(), sidebarIcons (+3 more)

### Community 102 - "Customers Api"
Cohesion: 0.33
Nodes (6): Customers API Contract, Customer Create Rules, Customer DTO, Customer Ledger Code, Customer Phone Normalization, Customer Update Preservation

### Community 103 - "layout.tsx"
Cohesion: 0.25
Nodes (7): inter, jetbrainsMono, metadata, RootLayout(), AiAssistantProvider(), createInitialMessages(), createMessage()

### Community 104 - "SupplierDetailPage.tsx"
Cohesion: 0.13
Nodes (25): SupplierProfilePage(), BADGE_TONES, METRIC_SURFACES, PROFILE_BUTTON_QUIET, PROFILE_METRIC_GRID, ProfileBadge(), ProfileErrorState(), ProfileLoadingState() (+17 more)

### Community 105 - "CreatePurchaseView.tsx"
Cohesion: 0.09
Nodes (48): CreatePurchasePage(), CreatePurchaseHeader(), CreatePurchaseHeaderProps, availableStock(), CreatePurchaseView(), addProductRow(), handleBarcodeScan(), handleProductSelect() (+40 more)

### Community 106 - "proxy.ts"
Cohesion: 0.47
Nodes (5): config, hasAuthCookie(), isPublicPath(), proxy(), PUBLIC_PATHS

### Community 107 - "suppliers/utils.ts"
Cohesion: 0.12
Nodes (23): DeleteSupplierDialog(), DeleteSupplierDialogProps, SupplierActionsMenu(), SupplierActionsMenuProps, SupplierFilters(), SupplierKpis(), SupplierKpisProps, PAGE_SIZES (+15 more)

### Community 108 - "PurchaseFormMockView.tsx"
Cohesion: 0.11
Nodes (18): AiPurchaseFormMockPage(), metadata, Props, PurchaseProductSearch(), handleKeyDown(), selectProduct(), PURCHASE_FORM_INITIAL_RESULTS, PURCHASE_FORM_MAX_ITEMS (+10 more)

### Community 109 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, start, test

### Community 110 - "lifecycle.js"
Cohesion: 0.40
Nodes (4): PURCHASE_FLOW, PURCHASE_STATUSES, SALE_FLOW, SALE_STATUSES

### Community 111 - "Suppliers Api"
Cohesion: 0.40
Nodes (5): Supplier Code Generator, Suppliers API Contract, Supplier DTO, Supplier Product ID Pruning, Supplier Update Preservation

### Community 112 - "DashboardPreview.tsx"
Cohesion: 0.60
Nodes (3): tiltStyle, DASHBOARD_PREVIEW_KPIS, DASHBOARD_PREVIEW_ORDERS

### Community 113 - "Project Memory"
Cohesion: 0.40
Nodes (5): Auth Phases 1 And 2, Invite Only Registration, JWT Refresh Session Lifecycle, Phase 8 Auth Deferrals, Auth And Tenant Rollout Flags

### Community 115 - "subscribeAlertsStream"
Cohesion: 0.36
Nodes (7): integerOr(), parseFrame(), subscribeAlertsStream(), connect(), notifyClose(), processFrame(), scheduleReconnect()

### Community 116 - "Implementation Progress"
Cohesion: 0.50
Nodes (4): Conditional Role Authorization, Lifecycle Transition Rules, Phase 4 Sales And Purchase Lifecycle Integrity, Tenant Fail Closed

### Community 117 - "dependencies"
Cohesion: 0.50
Nodes (4): dependencies, next@16.4.6, react@19.3.0, react-dom@19.3.0

### Community 118 - "disconnectTestDB"
Cohesion: 0.22
Nodes (12): disconnectTestDB(), connect(), cookieHeader(), disconnect(), financials(), getSummary(), lineItem(), loginAs() (+4 more)

### Community 120 - "ai-assistant.service.ts"
Cohesion: 0.23
Nodes (15): asObject(), assertOk(), readJson(), sanitizeCustomerUi(), sanitizeProductUi(), sanitizePurchaseUi(), sanitizeSupplierUi(), sanitizeToolsUsed() (+7 more)

### Community 122 - "n8n-purchase-create.test.js"
Cohesion: 0.31
Nodes (8): cookieHeader(), loginAs(), request, seedProduct(), seedPurchaseContext(), seedSupplier(), sendN8n(), uniqueSuffix()

### Community 123 - "Customer"
Cohesion: 0.43
Nodes (5): load(), fetchCustomers(), CustomerAutocompleteProps, useCustomerLookup(), load()

### Community 124 - "sales-orders/types.ts"
Cohesion: 0.15
Nodes (17): EditableItem, OrderFormDialogProps, newPaymentKey(), RecordPaymentDialog(), RecordPaymentDialogProps, HUB_OPTIONS, ORDER_STATUS_OPTIONS, PAYMENT_METHODS (+9 more)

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 747 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `handleSubmit()` connect `OrderFormDialog.tsx` to `purchase-form.ts`?**
  _High betweenness centrality (0.431) - this node is a cross-community bridge._
- **What connects `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization` to the rest of the system?**
  _79 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `customers/utils.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `status()` connect `OrderFormDialog.tsx` to `alert-engine.test.js`?**
  _High betweenness centrality (0.430) - this node is a cross-community bridge._
- **Should `Purchase Controller` be split into smaller, more focused modules?**
  _Cohesion score 0.11016949152542373 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Movement Deletion Contract` and `Compensating Stock Movement Reversal`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Public Business API Decision` and `Brands Enforce Tenant Auth`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._