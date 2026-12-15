# Graph Report - inv_system  (2026-12-15)

## Corpus Check
- 368 files · ~242,464 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 3, .log 3, .example 1)

## Summary
- 2874 nodes · 8208 edges · 135 communities (125 shown, 10 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 312 edges (avg confidence: 0.85)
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
- alert.service.js
- units.ts
- purchase-form.ts
- Sales Orders View
- react
- Product Controller
- apiFetch
- Package Group
- purchases/utils.ts
- auth.routes.js
- dashboard/utils.ts
- supplier.controller.js
- Brand Controller
- customer.service.ts
- financials.js
- supplier.service.ts
- units.ts
- Supplier Detail Data
- session.service.js
- ai-assistant.service.js
- auth.js
- inventory.controller.js
- EditSupplierDialog.tsx
- Invite Service
- CustomerOrdersLedger.tsx
- profile.ts
- brands/index.ts
- alert.service.ts
- backend/package.json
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
- PurchasesView.tsx
- scripts
- customers/types.ts
- createBusiness
- AddSupplierForm.tsx
- upload.middleware.js
- dashboard.service.ts
- Customer.js
- customer-form.ts
- inventory/page.tsx
- Supplier Financials Test
- sales-orders/utils.ts
- useAuthContext
- stock-integrity.test.js
- AdjustStockPanel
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
- ai-assistant.test.js
- Readme Group
- migrate-auth-tenancy.js
- setup-dotenv.test.js
- Project Memory
- Brands Api
- Implementation Progress
- alert-catalog.js
- middlewares.test.js
- n8n-auth.middleware.js
- server.js
- AppShell
- Customers Api
- alert-engine.test.js
- SupplierDetailPage.tsx
- CreatePurchaseView
- proxy.ts
- suppliers/utils.ts
- PurchaseFormMockView.tsx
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
- ai-assistant.service.ts
- ai-assistant.validator.js
- n8n-purchase-create.test.js
- Customer
- RecordPaymentDialog.tsx
- Window Group
- AiAssistantDrawer.tsx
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

## Communities (135 total, 10 thin omitted)

### Community 0 - "customers/utils.ts"
Cohesion: 0.16
Nodes (19): CustomerActionsMenu(), CustomerActionsMenuProps, CustomerKpis(), CustomerKpisProps, CustomersTable(), CustomersTableProps, OutstandingCell(), useCustomerProfile() (+11 more)

### Community 1 - "SupplierPurchaseLedger.tsx"
Cohesion: 0.25
Nodes (10): priceBasisLabel(), PROFILE_BUTTON_SECONDARY, exportPurchases(), FILTERS, PurchaseRow(), STATUS_TONES, StatusFilter, SupplierPurchaseLedger() (+2 more)

### Community 2 - "Purchase Controller"
Cohesion: 0.12
Nodes (51): applyStockReceipt(), basePurchasePrice(), buildPurchaseChanges(), clamp(), cleanString(), ConflictError, createPurchase(), createReceiptEntry() (+43 more)

### Community 3 - "SaleOrder.js"
Cohesion: 0.07
Nodes (23): mongoose, paymentRecordSchema, paymentRecordsField, mongoose, purchaseItemSchema, purchaseReceiptSchema, purchaseSchema, mongoose (+15 more)

### Community 4 - "Sale Order Controller"
Cohesion: 0.12
Nodes (47): applyStockAdjustments(), buildOrderChanges(), clamp(), cleanString(), ConflictError, createSaleOrder(), customerIdOf(), deleteSaleOrder() (+39 more)

### Community 5 - "sale-summary.service.js"
Cohesion: 0.14
Nodes (24): getSaleOrderSummary(), buildOutstandingPipeline(), buildRangePipeline(), buildSaleSummary(), getSaleSummaryTimeZone(), money(), mongoose, netSalesExpression() (+16 more)

### Community 6 - "n8n-create.test.js"
Cohesion: 0.08
Nodes (28): apiIdempotencyRecordSchema, IDEMPOTENCY_SCOPES, IDEMPOTENCY_STATUSES, mongoose, authTokenSchema, mongoose, mongoose, productSchema (+20 more)

### Community 7 - "alert.service.js"
Cohesion: 0.20
Nodes (18): compareAlerts(), dedupeKey(), listAlerts(), matchesFilters(), toUtcMs(), utcDayBounds(), buildAlert(), isoDate() (+10 more)

### Community 8 - "units.ts"
Cohesion: 0.06
Nodes (57): StockUnit, AddProductForm(), resetForm(), setPrice(), setPriceUnit(), submit(), AddProductPage(), blankForm() (+49 more)

### Community 9 - "purchase-form.ts"
Cohesion: 0.07
Nodes (55): Props, PurchaseFormCard(), InnerProps, PurchaseFormCardInner(), handleAddProduct(), handleBarcodeScan(), handleSubmit(), handleSupplierSelect() (+47 more)

### Community 10 - "Sales Orders View"
Cohesion: 0.16
Nodes (24): SalesOrdersPage(), handleCreateSale(), handleRecordPayment(), SalesOrdersView(), handleCancelConfirm(), handleCreateOrder(), handleDeleteOrder(), handleRecordPayment() (+16 more)

### Community 11 - "react"
Cohesion: 0.14
Nodes (14): CancelOrderDialog(), CancelOrderDialogProps, DeleteOrderDialog(), DeleteOrderDialogProps, OrderActionsMenu(), OrderActionsMenuProps, itemLabel(), OrdersTable() (+6 more)

### Community 12 - "Product Controller"
Cohesion: 0.15
Nodes (29): ensureCloudinaryConfigured(), getCloudinaryConfig(), buildProductMovement(), canonicalPriceFromBody(), ConflictError, createProduct(), deleteProduct(), destroyCloudinaryImage() (+21 more)

### Community 13 - "apiFetch"
Cohesion: 0.17
Nodes (24): apiFetch(), isAuthEndpoint(), isBrowser(), isPublicAuthPath(), redirectToExpiredSession(), refreshSession(), parseMoneyInput(), DetailItem() (+16 more)

### Community 14 - "Package Group"
Cohesion: 0.07
Nodes (33): eslintConfig, dependencies, next@16.4.6, react@19.3.0, react-dom@19.3.0, devDependencies, eslint@^9, eslint-config-next@16.4.6 (+25 more)

### Community 15 - "purchases/utils.ts"
Cohesion: 0.09
Nodes (45): Props, PurchaseFormSummary(), PURCHASE_FORM_SUBMISSION_ENABLED, DateTextInput(), commit(), DateTextInputProps, ActionDef, actionsForStatus() (+37 more)

### Community 16 - "auth.routes.js"
Cohesion: 0.13
Nodes (22): aiAssistantLimiter, clientIp(), createLimiter(), forgotPasswordLimiter, inviteValidateLimiter, loginLimiter, optionsFor(), { rateLimit, ipKeyGenerator } (+14 more)

### Community 17 - "dashboard/utils.ts"
Cohesion: 0.17
Nodes (23): ActivitySeed, addDays(), chartGeometry(), collectLowStockRows(), CustomRangeValidation, getActivityItems(), getDashboardKpis(), getOrderTotals() (+15 more)

### Community 18 - "supplier.controller.js"
Cohesion: 0.16
Nodes (28): buildSupplierChanges(), cleanString(), createSupplier(), deleteSupplier(), findOwnedSupplier(), generateSupplierCode(), getNextSupplierCode(), getSupplierByCode() (+20 more)

### Community 19 - "Brand Controller"
Cohesion: 0.21
Nodes (24): cleanString(), ConflictError, createBrand(), escapeRegex(), findOwnedBrand(), getBrandById(), handleControllerError(), isTenantEnforced() (+16 more)

### Community 20 - "customer.service.ts"
Cohesion: 0.22
Nodes (18): AddCustomerForm(), handleSubmit(), loadCode(), resetForm(), Field(), SectionCard(), SelectShell(), handleDeleteCustomer() (+10 more)

### Community 21 - "financials.js"
Cohesion: 0.10
Nodes (45): evaluateCustomerCreditLimit(), nonNegativeMoney(), aggregateCustomerFinancials(), aggregateSupplierFinancials(), deriveCustomerFinancialSummary(), deriveSupplierFinancialSummary(), mongoose, nonNegativeMoney() (+37 more)

### Community 22 - "supplier.service.ts"
Cohesion: 0.30
Nodes (15): usePurchaseLookups(), loadProducts(), loadSuppliers(), assertOk(), createSupplier(), deleteSupplier(), fetchSupplier(), fetchSuppliers() (+7 more)

### Community 23 - "units.ts"
Cohesion: 0.08
Nodes (33): CANONICAL_PRICE_DECIMALS, convertPrice(), formatStockWithPieces(), fromBasePieces(), normalizeUnit(), parseCanonicalPrice(), PIECES_PER_UNIT, priceForUnit() (+25 more)

### Community 24 - "Supplier Detail Data"
Cohesion: 0.13
Nodes (22): DOT_CLASSES, SupplierActivityTimelineProps, MasterProfileRow, Purchase, PurchaseDelivery, PurchaseLine, SupplierInvoiceRow, SupplierPaymentRow (+14 more)

### Community 25 - "session.service.js"
Cohesion: 0.16
Nodes (25): bcrypt, clearAuthCookies(), cookieOptions(), DUMMY_PASSWORD_HASH, login(), logout(), me(), refresh() (+17 more)

### Community 26 - "ai-assistant.service.js"
Cohesion: 0.15
Nodes (26): AiAssistantServiceError, buildPayload(), extractAssistantPayload(), extractReply(), getTimeoutMs(), isLocalDevelopmentEnv(), isLocalDevelopmentHost(), logWebhookEvent() (+18 more)

### Community 27 - "auth.js"
Cohesion: 0.14
Nodes (19): bcrypt, main(), mongoose, normalizeEmail(), parseArgs(), path, runCreateOwner(), slugify() (+11 more)

### Community 28 - "inventory.controller.js"
Cohesion: 0.16
Nodes (21): adjustStock(), cleanString(), ConflictError, deleteStockMovement(), findOwnedMovement(), getMovements(), handleControllerError(), isTenantEnforced() (+13 more)

### Community 29 - "EditSupplierDialog.tsx"
Cohesion: 0.10
Nodes (24): fetchInventoryProducts(), loadProducts(), load(), EMPTY_FORM, FieldProps, EditSupplierDialog(), handleOpeningBalancePayment(), handleSubmit() (+16 more)

### Community 30 - "Invite Service"
Cohesion: 0.18
Nodes (19): acceptInvite(), bcrypt, businessIdFor(), createInvite(), listInvites(), revokeInvite(), validateInvite(), normalizeEmail() (+11 more)

### Community 31 - "CustomerOrdersLedger.tsx"
Cohesion: 0.20
Nodes (18): CustomerInvoices(), CustomerInvoicesProps, CustomerOrdersLedger(), CustomerOrdersLedgerProps, exportOrders(), FILTERS, PaymentFilter, CustomerPayments() (+10 more)

### Community 32 - "profile.ts"
Cohesion: 0.22
Nodes (14): CustomerAccountDossier(), CustomerAccountDossierProps, DetailRow(), TONE_CLASSES, CustomerNotes(), CustomerNotesProps, TONE_CLASSES, buildCustomerActivity() (+6 more)

### Community 33 - "brands/index.ts"
Cohesion: 0.05
Nodes (70): BrandsPage(), BrandAutocomplete(), handleKeyDown(), selectBrand(), BrandAutocompleteProps, DropdownPosition, BrandDetailDialog(), BrandDetailDialogProps (+62 more)

### Community 34 - "alert.service.ts"
Cohesion: 0.17
Nodes (21): AlertsProvider(), load(), emptyStreamState(), instanceFromEventId(), StreamState, assertOk(), fetchAlerts(), JsonObject (+13 more)

### Community 35 - "backend/package.json"
Cohesion: 0.08
Nodes (33): dependencies, bcryptjs@^2.4.3, cloudinary@^2.5.1, cookie-parser@^1.4.7, cors@^2.8.5, dotenv@^16.6.1, express-rate-limit@^8.7.5, helmet@^8.3.0 (+25 more)

### Community 36 - "supplier-form.ts"
Cohesion: 0.15
Nodes (27): FieldError(), FieldLabel(), Props, SupplierFormCard(), handleSubmit(), onText(), setField(), AiAssistantSupplierFormUi (+19 more)

### Community 37 - "alert-stream.test.js"
Cohesion: 0.17
Nodes (12): authFor(), createAuthenticatedUser(), frameOf(), fs, makeRequest(), makeResponse(), mongoose, openStream() (+4 more)

### Community 38 - "Payment Integrity Test"
Cohesion: 0.18
Nodes (15): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), customerPayload(), loginAs() (+7 more)

### Community 39 - "alert-events.service.js"
Cohesion: 0.11
Nodes (33): accessTokenExpiresAtMs(), addToRegistry(), closeSessionsForUser(), closeSessionStreams(), closeStream(), crypto, ensureVersion(), getAccessTokenFromRequest() (+25 more)

### Community 40 - "SalesSummarySection.tsx"
Cohesion: 0.17
Nodes (15): catmullRomToBezierPath(), niceMaxFor(), SalesOverview(), SalesOverviewProps, RANGE_OPTIONS, SalesSummaryFilters(), SalesSummaryFiltersProps, SalesSummarySection() (+7 more)

### Community 41 - "SalesOrdersView.tsx"
Cohesion: 0.18
Nodes (15): SalesFilters(), SalesFiltersProps, STATUS_TABS, SalesOrdersHeader(), SalesOrdersHeaderProps, DateFilter, DateGroup, DraftOrderItemInput (+7 more)

### Community 42 - "OpeningBalancePaymentSection.tsx"
Cohesion: 0.23
Nodes (10): OPENING_BALANCE_PAYMENT_METHODS, formatDate(), formatRs(), newPaymentKey(), OpeningBalancePaymentSection(), handleSubmit(), OpeningBalancePaymentSectionProps, OpeningBalancePaymentInput (+2 more)

### Community 43 - "ai-assistant/types.ts"
Cohesion: 0.09
Nodes (35): AiAssistantChatContext, AiAssistantChatContextValue, AiAssistantProvider(), createInitialMessages(), createMessage(), AiAssistantChatRequest, AiAssistantChatResponse, AiAssistantCustomerFormSubmission (+27 more)

### Community 44 - "Tsconfig Group"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 45 - "Units Group"
Cohesion: 0.24
Nodes (15): assertPositiveQuantity(), CANONICAL_UNITS, cleanString(), convertPrice(), formatStock(), fromBasePieces(), normalizeQuantity(), parseMoneyInput() (+7 more)

### Community 46 - "profile-ui.tsx"
Cohesion: 0.26
Nodes (10): CustomerProfileSummary(), CustomerProfileSummaryProps, getCustomerFinancials(), formatRs(), PROFILE_METRIC_GRID, ProfileMetric(), SupplierDetailSummary(), SupplierDetailSummaryProps (+2 more)

### Community 47 - "Password Reset Service"
Cohesion: 0.24
Nodes (13): bcrypt, forgotPassword(), resetPassword(), isConfigured(), { Resend }, resendClient(), sendEmail(), consumePasswordResetToken() (+5 more)

### Community 48 - "customer.controller.js"
Cohesion: 0.14
Nodes (33): buildCustomerChanges(), CITIES, cleanString(), createCustomer(), CUSTOMER_TYPES, customerIdempotencyPayload(), customerResponse(), deleteCustomer() (+25 more)

### Community 49 - "alerts/utils.ts"
Cohesion: 0.09
Nodes (40): AlertItemCard(), ACTION_LABELS, CATEGORY_ICONS, CATEGORY_LABELS, CURRENCY_METRIC_KEYS, DATE_METRIC_KEYS, ENTITY_LABELS, METRIC_LABELS (+32 more)

### Community 50 - "customers/utils.ts"
Cohesion: 0.11
Nodes (13): CustomersFooter(), CustomersFooterProps, CustomersHeader(), CustomersHeaderProps, CustomersView(), confirmCustomerDelete(), handleExport(), PAGE_SIZES (+5 more)

### Community 51 - "opening-balance-payments.test.js"
Cohesion: 0.36
Nodes (11): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), loginAs(), payCustomer() (+3 more)

### Community 52 - "auth.service.ts"
Cohesion: 0.07
Nodes (41): ForgotPasswordPage(), metadata, inter, jetbrainsMono, metadata, RootLayout(), metadata, RegisterPage() (+33 more)

### Community 53 - "dashboard/utils.test.ts"
Cohesion: 0.16
Nodes (19): DashboardKpis(), DashboardKpisProps, KpiCard(), DetailRow(), ProfitDetailDialog(), ProfitDetailDialogProps, rangeLabel(), formatNullableMoney() (+11 more)

### Community 54 - "Lifecycle Integrity Test"
Cohesion: 0.22
Nodes (10): cookieHeader(), createApiProduct(), createApiSupplier(), loginAs(), purchasePayload(), randomSuffix(), request, seedAuth() (+2 more)

### Community 55 - "SuppliersView.tsx"
Cohesion: 0.12
Nodes (17): SuppliersPage(), SupplierFilters(), SuppliersHeader(), SuppliersHeaderProps, EMPTY_SUMMARY, SuppliersView(), applySupplierList(), confirmSupplierDelete() (+9 more)

### Community 56 - "Auth Api"
Cohesion: 0.14
Nodes (14): Auth API Contract, Auth Identity Model, Invite Role Rules, Auth OpenAPI Contract, Origin And Referer Check, Password Reset Flow, Auth Phase 3 Endpoints, Auth Rate Limits (+6 more)

### Community 57 - "CustomerProfile.tsx"
Cohesion: 0.17
Nodes (13): CustomerProfilePage(), SupplierProfilePage(), CustomerProfile(), CustomerProfileProps, ProfileTab, TABS, DeleteCustomerDialog(), PROFILE_BUTTON_DANGER_ICON (+5 more)

### Community 58 - "auth.middleware.js"
Cohesion: 0.31
Nodes (11): businessIdFor(), canManage(), changeRole(), deactivateUser(), listUsers(), authenticate(), getAccessToken(), findActiveSessionBySid() (+3 more)

### Community 59 - "PurchasesView.tsx"
Cohesion: 0.07
Nodes (56): save(), DeletePurchaseDialog(), DeletePurchaseDialogProps, PurchaseReceiptsDialog(), PurchaseReceiptsDialogProps, PurchasesFooter(), PurchasesFooterProps, PurchasesHeader() (+48 more)

### Community 60 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, create-owner, dev, migrate:auth-tenancy, migrate:indexes, start, test, test:watch

### Community 61 - "customers/types.ts"
Cohesion: 0.14
Nodes (30): EMPTY_FORM, CustomerFilters(), CustomerFiltersProps, EditCustomerDialogProps, EditCustomerFormValues, BALANCE_TABS, CITY_OPTIONS, CUSTOMER_TYPE_OPTIONS (+22 more)

### Community 62 - "createBusiness"
Cohesion: 0.10
Nodes (31): app, mongoose, refreshSessionSchema, cookieHeader(), loginAs(), request, seed(), request (+23 more)

### Community 63 - "AddSupplierForm.tsx"
Cohesion: 0.29
Nodes (8): AddSupplierForm(), handleSubmit(), loadCode(), resetForm(), save(), Field(), SectionCard(), fetchNextSupplierCode()

### Community 64 - "upload.middleware.js"
Cohesion: 0.50
Nodes (3): multer, storage, upload

### Community 65 - "dashboard.service.ts"
Cohesion: 0.20
Nodes (15): useDashboard(), load(), loadSummary(), assertOk(), fetchDashboardSnapshot(), fetchSaleOrderSummary(), PERIODS, readJson() (+7 more)

### Community 66 - "Customer.js"
Cohesion: 0.12
Nodes (16): customerSchema, mongoose, createCustomerRequest(), createProduct(), customerPayload(), randomSuffix(), request, customerSeed() (+8 more)

### Community 67 - "customer-form.ts"
Cohesion: 0.16
Nodes (26): CustomerFormCard(), handleSubmit(), onText(), setField(), FieldError(), FieldLabel(), Props, AiAssistantCustomerFormUi (+18 more)

### Community 68 - "inventory/page.tsx"
Cohesion: 0.06
Nodes (51): AdjustStockPanelProps, Direction, InventoryEmptyState(), InventoryEmptyStateProps, InventoryKpis(), InventoryKpisProps, FILTERS, MOVEMENT_BADGE_CLASS (+43 more)

### Community 69 - "Supplier Financials Test"
Cohesion: 0.33
Nodes (10): cookieHeader(), createProduct(), createPurchase(), createSupplier(), item(), loginAs(), purchasePayload(), randomSuffix() (+2 more)

### Community 70 - "sales-orders/utils.ts"
Cohesion: 0.13
Nodes (19): priced(), EditOrderDialog(), EditOrderDialogProps, NewOrderDialog(), NewOrderDialogProps, handleExport(), DraftOrderInput, createEmptyDraftOrder() (+11 more)

### Community 71 - "useAuthContext"
Cohesion: 0.39
Nodes (5): LoginPage(), metadata, useAuthContext(), LoginForm(), LoginView()

### Community 72 - "stock-integrity.test.js"
Cohesion: 0.25
Nodes (7): moveCount(), movementsFor(), productApiPayload(), randomSku(), request, seedProduct(), seedSupplier()

### Community 73 - "AdjustStockPanel"
Cohesion: 0.36
Nodes (8): AdjustStockPanel(), changeDirection(), changeQuantity(), changeUnit(), clampQuantity(), handleSubmit(), stepQuantity(), adjustStock()

### Community 74 - "migrate-indexes.js"
Cohesion: 0.18
Nodes (20): ALERT_INDEXES, databaseNameFromUri(), describeIndexOptions(), findCompoundUniqueIndex(), findOldGlobalUniqueIndex(), getIndexes(), main(), mongoose (+12 more)

### Community 75 - "Customer Financials Test"
Cohesion: 0.35
Nodes (9): cookieHeader(), createCustomer(), createProduct(), createSale(), customerPayload(), loginAs(), randomSuffix(), request (+1 more)

### Community 76 - "AlertsView.tsx"
Cohesion: 0.27
Nodes (9): NotificationsPage(), AlertsHeader(), AlertsList(), AlertsContext, AlertsContextValue, AlertsView(), useAlerts(), formatAlertCount() (+1 more)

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
Cohesion: 0.12
Nodes (27): formatRs(), DashboardPage(), CriticalLowStock(), DashboardQuickActions(), DashboardView(), DataSourceStrip(), ICON, OperationalActivity() (+19 more)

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
Cohesion: 0.11
Nodes (26): status(), CustomerAutocomplete(), handleKeyDown(), selectCustomer(), canonicalSalePrice(), EditableItem, emptyItem(), OrderFormDialog() (+18 more)

### Community 87 - "app.js"
Cohesion: 0.12
Nodes (15): allowedOrigins, cookieParser, cors, express, helmet, errorHandler(), brandSchema, mongoose (+7 more)

### Community 88 - "EditCustomerDialog"
Cohesion: 0.27
Nodes (9): EditCustomerDialog(), handleOpeningBalancePayment(), handleSubmit(), Field(), SelectShell(), toInput(), getCustomPaymentDays(), isCustomPaymentTerms() (+1 more)

### Community 89 - "suppliers/types.ts"
Cohesion: 0.20
Nodes (17): PAYABLE_TABS, SupplierFiltersProps, REGION_FILTER_OPTIONS, SORT_OPTIONS, STATUS_FILTER_OPTIONS, CreateSupplierInput, PayableFilter, PayableTone (+9 more)

### Community 90 - "ai-assistant.test.js"
Cohesion: 0.17
Nodes (16): express@^4.21.2, chatWithAssistant(), validate(), express, router, aiAssistantChatSchema, buildApp(), express (+8 more)

### Community 91 - "Readme Group"
Cohesion: 0.25
Nodes (8): First Owner Bootstrap Contract, Auth Phase 8 Deferrals, Auth Foundation Phase 2, First Owner Bootstrap, Backend Phase 8 Deferrals, Backend Rollout Flags, Backend StockFlow API, Test Database Guard

### Community 92 - "migrate-auth-tenancy.js"
Cohesion: 0.18
Nodes (14): applyBackfill(), collectCounts(), databaseNameFromUri(), main(), missingBusinessIdFilter(), mongoose, parseArgs(), path (+6 more)

### Community 93 - "setup-dotenv.test.js"
Cohesion: 0.20
Nodes (7): backendDir, dotenv, envPath, { execFileSync }, fs, path, setupPath

### Community 94 - "Project Memory"
Cohesion: 0.25
Nodes (7): Products And Inventory Under app, Auth And Tenancy State, Verified Current State Snapshot, Known Bugs Issues And Risks, Business Models Overview, Stale Documentation Risk, StockFlow Tech Stack

### Community 95 - "Brands Api"
Cohesion: 0.29
Nodes (7): Brand DTO, Brands API Contract, Cross Business Brand Returns 404, Brands Enforce Tenant Auth, Brand Product Relationship, Brand Search And Pagination, Phase 6A Product And Inventory Enforcement

### Community 96 - "Implementation Progress"
Cohesion: 0.29
Nodes (6): Sale Order Endpoints, Sale Payment Stock Invariance, Conditional Atomic Payment Updates, Legacy Paid Balance Migration, Embedded Payment Record Schema, Phase 2 Internal Payment Accounting

### Community 97 - "alert-catalog.js"
Cohesion: 0.17
Nodes (14): alertQuerySchema, alertsStreamHandler(), listAlertsHandler(), { z }, express, router, ALERT_DEFINITIONS, ALERT_TYPES (+6 more)

### Community 98 - "middlewares.test.js"
Cohesion: 0.25
Nodes (9): requireRole(), allowedOrigins(), checkOrigin(), requestOrigin(), UNSAFE_METHODS, express, { ipKeyGenerator }, request (+1 more)

### Community 99 - "n8n-auth.middleware.js"
Cohesion: 0.31
Nodes (11): enforceTenantAuth(), hasValidBusinessContext(), isEnabled(), requireRoleWhenEnforced(), authenticateN8nService(), crypto, enforceTenantAuthOrN8n(), getProvidedSecret() (+3 more)

### Community 100 - "server.js"
Cohesion: 0.16
Nodes (11): connectDB(), mongoose, isPlaceholder(), REQUIRED_SECRETS, validateAuthEnv(), http, path, startServer() (+3 more)

### Community 101 - "AppShell"
Cohesion: 0.17
Nodes (14): AppShell(), intelligenceMenu, mainMenu, NavGroup(), NavItem, roleLabel(), SidebarIcon(), sidebarIcons (+6 more)

### Community 102 - "Customers Api"
Cohesion: 0.33
Nodes (6): Customers API Contract, Customer Create Rules, Customer DTO, Customer Ledger Code, Customer Phone Normalization, Customer Update Preservation

### Community 103 - "alert-engine.test.js"
Cohesion: 0.17
Nodes (10): makeCustomer(), makeProduct(), makePurchase(), makeSale(), makeSupplier(), mongoose, nextSuffix(), NOW (+2 more)

### Community 104 - "SupplierDetailPage.tsx"
Cohesion: 0.18
Nodes (13): BADGE_TONES, METRIC_SURFACES, PROFILE_BUTTON_PRIMARY, PROFILE_BUTTON_QUIET, ProfileBadge(), ProfileTabItem, ProfileTone, VALUE_TONES (+5 more)

### Community 105 - "CreatePurchaseView"
Cohesion: 0.13
Nodes (28): CreatePurchaseHeader(), CreatePurchaseHeaderProps, availableStock(), CreatePurchaseView(), addProductRow(), handleBarcodeScan(), handleProductSelect(), handlePurchaseDateChange() (+20 more)

### Community 106 - "proxy.ts"
Cohesion: 0.47
Nodes (5): config, hasAuthCookie(), isPublicPath(), proxy(), PUBLIC_PATHS

### Community 107 - "suppliers/utils.ts"
Cohesion: 0.15
Nodes (16): DeleteSupplierDialog(), DeleteSupplierDialogProps, SupplierActionsMenu(), SupplierActionsMenuProps, SupplierKpis(), SupplierKpisProps, PAGE_SIZES, SuppliersFooter() (+8 more)

### Community 108 - "PurchaseFormMockView.tsx"
Cohesion: 0.20
Nodes (9): AiPurchaseFormMockPage(), metadata, PURCHASE_FORM_MOCK_ENABLED, mockProducts, mockPurchaseScenarios, mockSuppliers, PreviewState, PurchaseFormMockView() (+1 more)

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
Cohesion: 0.26
Nodes (10): connect(), cookieHeader(), financials(), getSummary(), lineItem(), loginAs(), mongoose, order() (+2 more)

### Community 120 - "ai-assistant.service.ts"
Cohesion: 0.36
Nodes (11): asObject(), assertOk(), readJson(), sanitizeCustomerUi(), sanitizeProductUi(), sanitizePurchaseUi(), sanitizeSupplierUi(), sanitizeToolsUsed() (+3 more)

### Community 121 - "ai-assistant.validator.js"
Cohesion: 0.18
Nodes (10): customerFormSubmissionSchema, customerFormSubmissionValuesSchema, formSubmissionSchema, historyItemSchema, PRODUCT_WAREHOUSES, productFormSubmissionSchema, productFormSubmissionValuesSchema, supplierFormSubmissionSchema (+2 more)

### Community 122 - "n8n-purchase-create.test.js"
Cohesion: 0.31
Nodes (8): cookieHeader(), loginAs(), request, seedProduct(), seedPurchaseContext(), seedSupplier(), sendN8n(), uniqueSuffix()

### Community 123 - "Customer"
Cohesion: 0.29
Nodes (7): load(), DeleteCustomerDialogProps, fetchCustomers(), Customer, CustomerAutocompleteProps, useCustomerLookup(), load()

### Community 124 - "RecordPaymentDialog.tsx"
Cohesion: 0.27
Nodes (7): newPaymentKey(), RecordPaymentDialog(), RecordPaymentDialogProps, SalesKpis(), SalesKpisProps, formatRs(), SalesKpisData

### Community 125 - "Window Group"
Cohesion: 1.00
Nodes (3): Three window-control dots depicted in the icon, Window Icon SVG (16x16 gray line-art), Window frame glyph depicted in the icon

### Community 126 - "AiAssistantDrawer.tsx"
Cohesion: 0.36
Nodes (4): AiAssistantDrawer(), AiAssistantDrawerProps, useAiAssistantChatContext(), useAiAssistantChat()

## Ambiguous Edges - Review These
- `Movement Deletion Contract` → `Compensating Stock Movement Reversal`  [AMBIGUOUS]
  backend/docs/inventory-api.md · relation: conceptually_related_to
- `Public Business API Decision` → `Brands Enforce Tenant Auth`  [AMBIGUOUS]
  PROJECT_MEMORY.md · relation: conceptually_related_to

## Knowledge Gaps
- **79 isolated node(s):** `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization`, `Customer Update Preservation`, `Supplier Code Generator` (+74 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 748 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `handleSubmit()` connect `OrderFormDialog.tsx` to `units.ts`?**
  _High betweenness centrality (0.434) - this node is a cross-community bridge._
- **What connects `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization` to the rest of the system?**
  _79 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Purchase Controller` be split into smaller, more focused modules?**
  _Cohesion score 0.11864406779661017 - nodes in this community are weakly interconnected._
- **Why does `status()` connect `OrderFormDialog.tsx` to `alert-engine.test.js`?**
  _High betweenness centrality (0.434) - this node is a cross-community bridge._
- **Should `SaleOrder.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07207207207207207 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Movement Deletion Contract` and `Compensating Stock Movement Reversal`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Public Business API Decision` and `Brands Enforce Tenant Auth`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._