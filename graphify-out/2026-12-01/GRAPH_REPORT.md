# Graph Report - inv_system  (2026-12-01)

## Corpus Check
- 327 files · ~200,331 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .example 1, .ico 1)

## Summary
- 2421 nodes · 6849 edges · 113 communities (104 shown, 9 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 286 edges (avg confidence: 0.85)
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
- customer.controller.js
- units.ts
- migrate-indexes.js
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
- inventory/utils.ts
- backend/package.json
- customers/types.ts
- auth.js
- Payment Integrity Test
- alert-events.service.js
- SaleOrder.js
- SalesOrdersView.tsx
- suppliers/utils.ts
- useAiAssistantChat.ts
- Tsconfig Group
- Units Group
- ReceivePurchaseDialog.tsx
- Password Reset Service
- devDependencies
- alerts/utils.ts
- sales-summary-tool.test.js
- opening-balance-payments.test.js
- EditSupplierDialog.tsx
- AddSupplierForm
- Lifecycle Integrity Test
- customer.service.ts
- Auth Api
- upload.middleware.js
- stock-integrity.test.js
- alert-engine.test.js
- ai-tools.service.js
- customers/utils.ts
- app.js
- migrate-auth-tenancy.js
- auth.middleware.js
- setup-dotenv.test.js
- app.js
- ai-assistant.service.js
- AdjustStockPanel
- Supplier Financials Test
- sales-orders/types.ts
- tenantFilter
- OrderFormDialog
- apiFetch
- RecordPaymentDialog.tsx
- Customer Financials Test
- SupplierPurchaseLedger.tsx
- Inventory Api
- Implementation Progress
- Agents Group
- ai-assistant.controller.js
- dashboard/types.ts
- Skill Group
- Sales Orders Api
- Purchases Api
- Tenancy Group
- templates.js
- ai-tool.validator.js
- suppliers/types.ts
- Readme Group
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
3. `mongoose` - 39 edges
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

## Communities (113 total, 9 thin omitted)

### Community 0 - "auth.service.ts"
Cohesion: 0.06
Nodes (53): ForgotPasswordPage(), metadata, inter, jetbrainsMono, metadata, RootLayout(), LoginPage(), metadata (+45 more)

### Community 1 - "SupplierDetailPage.tsx"
Cohesion: 0.12
Nodes (29): CustomerProfile(), handleCreateSale(), handleRecordPayment(), BADGE_TONES, METRIC_SURFACES, PROFILE_BUTTON_QUIET, PROFILE_CARD, PROFILE_METRIC_GRID (+21 more)

### Community 2 - "Purchase Controller"
Cohesion: 0.13
Nodes (44): applyStockReceipt(), basePurchasePrice(), buildPurchaseChanges(), clamp(), cleanString(), ConflictError, createPurchase(), createReceiptEntry() (+36 more)

### Community 3 - "test-db.js"
Cohesion: 0.09
Nodes (26): authTokenSchema, mongoose, mongoose, productSchema, mongoose, stockMovementSchema, clearTestDB(), connectTestDB() (+18 more)

### Community 4 - "Sale Order Controller"
Cohesion: 0.14
Nodes (41): applyStockAdjustments(), buildOrderChanges(), clamp(), cleanString(), ConflictError, createSaleOrder(), customerIdOf(), deleteSaleOrder() (+33 more)

### Community 5 - "purchases/utils.ts"
Cohesion: 0.18
Nodes (21): formatStockWithPieces(), toBasePieces(), ProductPicker(), handleKeyDown(), selectProduct(), PurchaseItemsTable(), PurchaseItemsTableProps, PurchasePreviewDialogProps (+13 more)

### Community 6 - "EditCustomerDialog"
Cohesion: 0.14
Nodes (21): loadCode(), handleDeleteCustomer(), confirmCustomerDelete(), load(), EditCustomerDialog(), handleOpeningBalancePayment(), handleSubmit(), Field() (+13 more)

### Community 7 - "customer.controller.js"
Cohesion: 0.05
Nodes (80): alertQuerySchema, alertsStreamHandler(), listAlertsHandler(), { z }, buildCustomerChanges(), CITIES, cleanString(), createCustomer() (+72 more)

### Community 8 - "units.ts"
Cohesion: 0.08
Nodes (43): CANONICAL_PRICE_DECIMALS, convertPrice(), fromBasePieces(), PIECES_PER_UNIT, priceForUnit(), pricePerPiece(), roundCanonicalPrice(), roundMoney() (+35 more)

### Community 9 - "migrate-indexes.js"
Cohesion: 0.20
Nodes (16): ALERT_INDEXES, databaseNameFromUri(), findCompoundUniqueIndex(), findOldGlobalUniqueIndex(), getIndexes(), main(), mongoose, parseArgs() (+8 more)

### Community 10 - "Sales Orders View"
Cohesion: 0.12
Nodes (29): SalesOrdersPage(), useCustomerProfile(), load(), applyCustomerOrderMetrics(), customerMatchesOrder(), findCustomerForOrder(), phoneDigits(), SalesFilters() (+21 more)

### Community 11 - "OrdersTable.tsx"
Cohesion: 0.15
Nodes (13): CancelOrderDialog(), CancelOrderDialogProps, DeleteOrderDialog(), DeleteOrderDialogProps, OrderActionsMenu(), OrderActionsMenuProps, itemLabel(), OrdersTable() (+5 more)

### Community 12 - "Product Controller"
Cohesion: 0.15
Nodes (28): ensureCloudinaryConfigured(), getCloudinaryConfig(), buildProductMovement(), canonicalPriceFromBody(), ConflictError, createProduct(), deleteProduct(), destroyCloudinaryImage() (+20 more)

### Community 13 - "PurchasesView.tsx"
Cohesion: 0.12
Nodes (25): ACTIONS, PurchaseActionsMenu(), PurchaseActionsMenuProps, PurchasesFooter(), PurchasesFooterProps, PurchasesHeader(), PurchasesHeaderProps, PurchasesSummary() (+17 more)

### Community 14 - "Package Group"
Cohesion: 0.10
Nodes (26): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.4.6, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/node@^20, @types/react@^19 (+18 more)

### Community 15 - "formatRs"
Cohesion: 0.18
Nodes (16): DateTextInput(), commit(), DateTextInputProps, DeletePurchaseDialog(), DeletePurchaseDialogProps, PurchaseContextCard(), PurchaseContextCardProps, PurchasePreviewDialog() (+8 more)

### Community 16 - "auth.routes.js"
Cohesion: 0.09
Nodes (31): requireRole(), allowedOrigins(), checkOrigin(), requestOrigin(), UNSAFE_METHODS, clientIp(), createLimiter(), forgotPasswordLimiter (+23 more)

### Community 17 - "react"
Cohesion: 0.13
Nodes (27): parseMoneyInput(), DetailItem(), Flag(), ProductDetailModal(), ProductDetailModalProps, ProductsPage(), ProductsPageContent(), formatDate() (+19 more)

### Community 18 - "supplier.controller.js"
Cohesion: 0.16
Nodes (28): buildSupplierChanges(), cleanString(), createSupplier(), deleteSupplier(), findOwnedSupplier(), generateSupplierCode(), getNextSupplierCode(), getSupplierByCode() (+20 more)

### Community 19 - "Brand Controller"
Cohesion: 0.21
Nodes (24): cleanString(), ConflictError, createBrand(), escapeRegex(), findOwnedBrand(), getBrandById(), handleControllerError(), isTenantEnforced() (+16 more)

### Community 20 - "SuppliersView"
Cohesion: 0.11
Nodes (15): SuppliersPage(), SuppliersHeader(), SuppliersHeaderProps, SuppliersView(), applySupplierList(), confirmSupplierDelete(), handleExport(), handleSupplierSaved() (+7 more)

### Community 21 - "financials.js"
Cohesion: 0.16
Nodes (26): cleanString(), OpeningBalancePaymentConflictError, OpeningBalancePaymentNotFoundError, OpeningBalancePaymentValidationError, recordOpeningBalancePayment(), scopedFilter(), buildLegacyBalancePayment(), buildPaymentLabel() (+18 more)

### Community 22 - "supplier.service.ts"
Cohesion: 0.25
Nodes (20): apiFetch(), isAuthEndpoint(), isBrowser(), isPublicAuthPath(), redirectToExpiredSession(), refreshSession(), handleDelete(), load() (+12 more)

### Community 23 - "inventory/page.tsx"
Cohesion: 0.10
Nodes (28): InventoryEmptyState(), InventoryEmptyStateProps, MovementsLedger(), StockTable(), StockMovementDto, InventoryPage(), handleAdjusted(), handleDeleteMovement() (+20 more)

### Community 24 - "Supplier Detail Data"
Cohesion: 0.12
Nodes (24): DOT_CLASSES, SupplierActivityTimelineProps, MasterProfileRow, Purchase, PurchaseDelivery, PurchaseLine, PurchaseStatus, SupplierFinancials (+16 more)

### Community 25 - "session.service.js"
Cohesion: 0.16
Nodes (26): bcrypt, clearAuthCookies(), cookieOptions(), DUMMY_PASSWORD_HASH, login(), logout(), me(), refresh() (+18 more)

### Community 26 - "CustomersView.tsx"
Cohesion: 0.11
Nodes (11): CustomersFooter(), CustomersFooterProps, CustomersHeader(), CustomersHeaderProps, CustomersView(), handleExport(), DeleteCustomerDialog(), PAGE_SIZES (+3 more)

### Community 27 - "Dashboard Utilities"
Cohesion: 0.19
Nodes (25): fetchDashboardSnapshot(), PERIODS, ActivitySeed, addDays(), chartGeometry(), collectLowStockRows(), getActivityItems(), getDashboardKpis() (+17 more)

### Community 28 - "mongoose"
Cohesion: 0.13
Nodes (24): express@^4.21.2, adjustStock(), cleanString(), ConflictError, deleteStockMovement(), findOwnedMovement(), getMovements(), handleControllerError() (+16 more)

### Community 29 - "EditCustomerDialog.tsx"
Cohesion: 0.23
Nodes (10): OPENING_BALANCE_PAYMENT_METHODS, formatDate(), formatRs(), newPaymentKey(), OpeningBalancePaymentSection(), handleSubmit(), OpeningBalancePaymentSectionProps, OpeningBalancePaymentInput (+2 more)

### Community 30 - "Invite Service"
Cohesion: 0.18
Nodes (19): acceptInvite(), bcrypt, businessIdFor(), createInvite(), listInvites(), revokeInvite(), validateInvite(), normalizeEmail() (+11 more)

### Community 31 - "CustomerProfile.tsx"
Cohesion: 0.16
Nodes (22): priceBasisLabel(), CustomerInvoices(), CustomerInvoicesProps, CustomerOrdersLedger(), CustomerOrdersLedgerProps, exportOrders(), FILTERS, PaymentFilter (+14 more)

### Community 32 - "profile.ts"
Cohesion: 0.23
Nodes (13): CustomerAccountDossier(), CustomerAccountDossierProps, DetailRow(), TONE_CLASSES, CustomerNotes(), CustomerNotesProps, TONE_CLASSES, buildCustomerActivity() (+5 more)

### Community 33 - "brands/index.ts"
Cohesion: 0.05
Nodes (71): BrandsPage(), BrandAutocomplete(), handleKeyDown(), selectBrand(), BrandAutocompleteProps, DropdownPosition, BrandDetailDialog(), BrandDetailDialogProps (+63 more)

### Community 34 - "inventory/utils.ts"
Cohesion: 0.09
Nodes (26): AdjustStockPanelProps, Direction, FILTERS, MOVEMENT_BADGE_CLASS, MOVEMENT_ROW_CLASS, MovementFilter, MovementsLedgerProps, SEVERITY_ORDER (+18 more)

### Community 35 - "backend/package.json"
Cohesion: 0.11
Nodes (24): dependencies, bcryptjs@^2.4.3, cloudinary@^2.5.1, cookie-parser@^1.4.7, cors@^2.8.5, dotenv@^16.6.1, express-rate-limit@^8.7.5, @google/genai@^3.6.1 (+16 more)

### Community 36 - "customers/types.ts"
Cohesion: 0.24
Nodes (13): DeleteCustomerDialogProps, fetchCustomer(), BalanceFilter, CreateCustomerInput, CreditStatus, Customer, CustomerDto, CustomerFilters (+5 more)

### Community 37 - "auth.js"
Cohesion: 0.18
Nodes (14): bcrypt, main(), mongoose, normalizeEmail(), parseArgs(), path, runCreateOwner(), slugify() (+6 more)

### Community 38 - "Payment Integrity Test"
Cohesion: 0.18
Nodes (15): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), customerPayload(), loginAs() (+7 more)

### Community 39 - "alert-events.service.js"
Cohesion: 0.07
Nodes (44): isPlaceholder(), REQUIRED_SECRETS, validateAuthEnv(), http, path, startServer(), accessTokenExpiresAtMs(), addToRegistry() (+36 more)

### Community 40 - "SaleOrder.js"
Cohesion: 0.10
Nodes (24): customerSchema, mongoose, mongoose, paymentRecordSchema, paymentRecordsField, mongoose, purchaseItemSchema, purchaseReceiptSchema (+16 more)

### Community 41 - "SalesOrdersView.tsx"
Cohesion: 0.15
Nodes (18): EditOrderDialog(), EditOrderDialogProps, NewOrderDialog(), NewOrderDialogProps, SalesOrdersHeader(), SalesOrdersHeaderProps, handleExport(), DraftOrderInput (+10 more)

### Community 42 - "suppliers/utils.ts"
Cohesion: 0.15
Nodes (16): DeleteSupplierDialog(), DeleteSupplierDialogProps, SupplierActionsMenu(), SupplierActionsMenuProps, SupplierKpis(), SupplierKpisProps, PAGE_SIZES, SuppliersFooter() (+8 more)

### Community 43 - "useAiAssistantChat.ts"
Cohesion: 0.20
Nodes (12): AiAssistantDrawer(), AiAssistantDrawerProps, createMessage(), INITIAL_MESSAGES, useAiAssistantChat(), assertOk(), readJson(), sendAssistantMessage() (+4 more)

### Community 44 - "Tsconfig Group"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 45 - "Units Group"
Cohesion: 0.20
Nodes (22): orderedBaseQuantityOf(), receivedBaseQuantityOf(), receivingProgress(), assertPositiveQuantity(), CANONICAL_UNITS, cleanString(), convertPrice(), formatStock() (+14 more)

### Community 46 - "ReceivePurchaseDialog.tsx"
Cohesion: 0.17
Nodes (14): PurchaseDetailDialog(), PurchaseDetailDialogProps, PurchaseReceiptsDialog(), PurchaseReceiptsDialogProps, initialValues(), itemKey(), ReceivedValues, ReceivePurchaseDialog() (+6 more)

### Community 47 - "Password Reset Service"
Cohesion: 0.22
Nodes (13): bcrypt, forgotPassword(), resetPassword(), isConfigured(), { Resend }, resendClient(), sendEmail(), consumePasswordResetToken() (+5 more)

### Community 48 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, jest@^30.5.2, nodemon@^3.1.9, supertest@^7.3.2, jest, nodemon

### Community 49 - "alerts/utils.ts"
Cohesion: 0.05
Nodes (77): NotificationsPage(), AlertItemCard(), AlertsHeader(), AlertsList(), AlertsContext, AlertsContextValue, AlertsProvider(), load() (+69 more)

### Community 50 - "sales-summary-tool.test.js"
Cohesion: 0.36
Nodes (9): cookieHeader(), createCustomer(), createProduct(), createSale(), loginAs(), mongoose, request, salePayload() (+1 more)

### Community 51 - "opening-balance-payments.test.js"
Cohesion: 0.36
Nodes (11): cookieHeader(), createCustomer(), createProduct(), createPurchase(), createSale(), createSupplier(), loginAs(), payCustomer() (+3 more)

### Community 52 - "EditSupplierDialog.tsx"
Cohesion: 0.16
Nodes (12): EditSupplierDialog(), handleOpeningBalancePayment(), handleSubmit(), EditSupplierDialogProps, Field(), SelectShell(), toInput(), ProductMultiSelect() (+4 more)

### Community 53 - "AddSupplierForm"
Cohesion: 0.18
Nodes (13): AddSupplierForm(), handleSubmit(), loadCode(), resetForm(), save(), EMPTY_FORM, Field(), FieldProps (+5 more)

### Community 54 - "Lifecycle Integrity Test"
Cohesion: 0.22
Nodes (10): cookieHeader(), createApiProduct(), createApiSupplier(), loginAs(), purchasePayload(), randomSuffix(), request, seedAuth() (+2 more)

### Community 55 - "customer.service.ts"
Cohesion: 0.13
Nodes (26): AddCustomerPage(), AddCustomerForm(), handleSubmit(), resetForm(), EMPTY_FORM, Field(), SectionCard(), SelectShell() (+18 more)

### Community 56 - "Auth Api"
Cohesion: 0.14
Nodes (14): Auth API Contract, Auth Identity Model, Invite Role Rules, Auth OpenAPI Contract, Origin And Referer Check, Password Reset Flow, Auth Phase 3 Endpoints, Auth Rate Limits (+6 more)

### Community 57 - "upload.middleware.js"
Cohesion: 0.33
Nodes (5): multer@^1.4.5-lts.1, multer, storage, upload, multer

### Community 58 - "stock-integrity.test.js"
Cohesion: 0.25
Nodes (7): moveCount(), movementsFor(), productApiPayload(), randomSku(), request, seedProduct(), seedSupplier()

### Community 59 - "alert-engine.test.js"
Cohesion: 0.17
Nodes (10): makeCustomer(), makeProduct(), makePurchase(), makeSale(), makeSupplier(), mongoose, nextSuffix(), NOW (+2 more)

### Community 60 - "ai-tools.service.js"
Cohesion: 0.23
Nodes (11): getSalesSummaryTool(), hasValidBusinessContext(), listAiTools(), express, router, AI_TOOL_DECLARATIONS, AI_TOOL_EXECUTORS, executeAiTool() (+3 more)

### Community 61 - "customers/utils.ts"
Cohesion: 0.18
Nodes (18): CustomerActionsMenu(), CustomerActionsMenuProps, CustomerKpis(), CustomerKpisProps, CustomerProfileSummary(), CustomerProfileSummaryProps, CustomersTable(), CustomersTableProps (+10 more)

### Community 62 - "app.js"
Cohesion: 0.08
Nodes (36): allowedOrigins, app, cookieParser, cors, express, helmet, mongoose, refreshSessionSchema (+28 more)

### Community 63 - "migrate-auth-tenancy.js"
Cohesion: 0.27
Nodes (12): applyBackfill(), collectCounts(), databaseNameFromUri(), main(), missingBusinessIdFilter(), mongoose, parseArgs(), path (+4 more)

### Community 64 - "auth.middleware.js"
Cohesion: 0.31
Nodes (11): businessIdFor(), canManage(), changeRole(), deactivateUser(), listUsers(), authenticate(), getAccessToken(), findActiveSessionBySid() (+3 more)

### Community 65 - "setup-dotenv.test.js"
Cohesion: 0.20
Nodes (7): backendDir, dotenv, envPath, { execFileSync }, fs, path, setupPath

### Community 66 - "app.js"
Cohesion: 0.18
Nodes (12): createCustomerRequest(), createProduct(), customerPayload(), randomSuffix(), request, customerSeed(), seedCustomer(), createProduct() (+4 more)

### Community 67 - "ai-assistant.service.js"
Cohesion: 0.24
Nodes (12): extractText(), { GoogleGenAI }, normalizeHistory(), runAssistantChat(), SYSTEM_INSTRUCTION, toToolErrorResult(), toToolResponsePart(), getGeminiClient() (+4 more)

### Community 68 - "AdjustStockPanel"
Cohesion: 0.36
Nodes (8): AdjustStockPanel(), changeDirection(), changeQuantity(), changeUnit(), clampQuantity(), handleSubmit(), stepQuantity(), adjustStock()

### Community 69 - "Supplier Financials Test"
Cohesion: 0.33
Nodes (10): cookieHeader(), createProduct(), createPurchase(), createSupplier(), item(), loginAs(), purchasePayload(), randomSuffix() (+2 more)

### Community 70 - "sales-orders/types.ts"
Cohesion: 0.21
Nodes (17): SalesFiltersProps, STATUS_TABS, DATE_OPTIONS, HUB_OPTIONS, PAYMENT_OPTIONS, DateFilter, DraftOrderItemInput, HubFilter (+9 more)

### Community 71 - "tenantFilter"
Cohesion: 0.40
Nodes (9): getSalesSummary(), utcDayAfter(), utcStartOfDay(), assertOwned(), findOwned(), mongoose, notFoundError(), resolveBusinessId() (+1 more)

### Community 72 - "OrderFormDialog"
Cohesion: 0.12
Nodes (23): status(), CustomerAutocomplete(), handleKeyDown(), selectCustomer(), CustomerAutocompleteProps, canonicalSalePrice(), EditableItem, emptyItem() (+15 more)

### Community 73 - "apiFetch"
Cohesion: 0.17
Nodes (22): save(), PurchasesView(), applyUpdatedPurchase(), handleAction(), handleDeleteConfirm(), handleExport(), handlePaymentConfirm(), handleReceiveConfirm() (+14 more)

### Community 74 - "RecordPaymentDialog.tsx"
Cohesion: 0.24
Nodes (8): newPaymentKey(), RecordPaymentDialog(), RecordPaymentDialogProps, SalesKpis(), SalesKpisProps, PAYMENT_METHODS, formatRs(), SalesKpisData

### Community 75 - "Customer Financials Test"
Cohesion: 0.35
Nodes (9): cookieHeader(), createCustomer(), createProduct(), createSale(), customerPayload(), loginAs(), randomSuffix(), request (+1 more)

### Community 76 - "SupplierPurchaseLedger.tsx"
Cohesion: 0.24
Nodes (9): PROFILE_BUTTON_SECONDARY, PROFILE_TABLE_HEAD, exportPurchases(), FILTERS, PurchaseRow(), STATUS_TONES, StatusFilter, SupplierPurchaseLedger() (+1 more)

### Community 77 - "Inventory Api"
Cohesion: 0.20
Nodes (10): Adjust Stock Endpoint, Inventory API Contract, Movement Flavor Breakdown, Movement Deletion Contract, Stock Movement Ledger, Movement Party Name Snapshot, Compensating Stock Movement Reversal, Immutable Stock Movements (+2 more)

### Community 78 - "Implementation Progress"
Cohesion: 0.20
Nodes (9): Purchase Standalone Compensation, Centralized Financial Recalculation, Standalone Compensation Rollback, Opening Balance Immutability, Phase 1 Customer And Supplier Financial Records, roundMoney Helper, runWithSession Helper, Serialized Recomputation Queue (+1 more)

### Community 79 - "Agents Group"
Cohesion: 0.20
Nodes (8): Cloudinary Upload Requirements, Feature Based Architecture, Next.js Breaking Changes Notice, Frontend Agent Rules, API Service Layer Rules, State Management Priority, TypeScript Rules, Cloudinary Configuration

### Community 80 - "ai-assistant.controller.js"
Cohesion: 0.32
Nodes (6): chatSchema, chatWithAssistant(), hasValidBusinessContext(), { z }, express, router

### Community 81 - "dashboard/types.ts"
Cohesion: 0.11
Nodes (33): InventoryKpis(), InventoryKpisProps, formatCompactRs(), formatNumber(), formatRs(), DashboardPage(), CriticalLowStock(), DashboardKpis() (+25 more)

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

### Community 87 - "ai-tool.validator.js"
Cohesion: 0.33
Nodes (4): zod@^4.6.7, salesSummaryArgsSchema, { z }, zod

### Community 89 - "suppliers/types.ts"
Cohesion: 0.18
Nodes (21): PAYABLE_TABS, SupplierFilters(), SupplierFiltersProps, EMPTY_SUMMARY, REGION_FILTER_OPTIONS, SORT_OPTIONS, STATUS_FILTER_OPTIONS, CreateSupplierInput (+13 more)

### Community 91 - "Readme Group"
Cohesion: 0.25
Nodes (8): First Owner Bootstrap Contract, Auth Phase 8 Deferrals, Auth Foundation Phase 2, First Owner Bootstrap, Backend Phase 8 Deferrals, Backend Rollout Flags, Backend StockFlow API, Test Database Guard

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
Cohesion: 0.17
Nodes (14): AppShell(), intelligenceMenu, mainMenu, NavGroup(), NavItem, roleLabel(), SidebarIcon(), sidebarIcons (+6 more)

### Community 102 - "Customers Api"
Cohesion: 0.33
Nodes (6): Customers API Contract, Customer Create Rules, Customer DTO, Customer Ledger Code, Customer Phone Normalization, Customer Update Preservation

### Community 104 - "lifecycle.js"
Cohesion: 0.40
Nodes (4): PURCHASE_FLOW, PURCHASE_STATUSES, SALE_FLOW, SALE_STATUSES

### Community 105 - "CreatePurchaseView"
Cohesion: 0.20
Nodes (20): normalizeUnit(), CreatePurchasePage(), availableStock(), CreatePurchaseView(), addProductRow(), handleBarcodeScan(), handleProductSelect(), handlePurchaseDateChange() (+12 more)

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
Nodes (13): authFor(), frameOf(), fs, makeRequest(), makeResponse(), mongoose, openStream(), parseFrames() (+5 more)

### Community 125 - "Window Group"
Cohesion: 1.00
Nodes (3): Three window-control dots depicted in the icon, Window Icon SVG (16x16 gray line-art), Window frame glyph depicted in the icon

### Community 139 - "CreatePurchaseView.tsx"
Cohesion: 0.16
Nodes (14): CreatePurchaseHeader(), CreatePurchaseHeaderProps, PurchaseSummaryCardProps, newPaymentKey(), RecordPurchasePaymentDialog(), RecordPurchasePaymentDialogProps, PAYMENT_METHODS, PURCHASE_FORM_STATUSES (+6 more)

## Ambiguous Edges - Review These
- `Movement Deletion Contract` → `Compensating Stock Movement Reversal`  [AMBIGUOUS]
  backend/docs/inventory-api.md · relation: conceptually_related_to
- `Public Business API Decision` → `Brands Enforce Tenant Auth`  [AMBIGUOUS]
  PROJECT_MEMORY.md · relation: conceptually_related_to

## Knowledge Gaps
- **79 isolated node(s):** `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization`, `Customer Update Preservation`, `Supplier Code Generator` (+74 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 647 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `handleSubmit()` connect `OrderFormDialog` to `CreatePurchaseView`?**
  _High betweenness centrality (0.421) - this node is a cross-community bridge._
- **What connects `Customer DTO`, `Customer Ledger Code`, `Customer Phone Normalization` to the rest of the system?**
  _79 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `auth.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05543859649122807 - nodes in this community are weakly interconnected._
- **Why does `status()` connect `OrderFormDialog` to `alert-engine.test.js`?**
  _High betweenness centrality (0.420) - this node is a cross-community bridge._
- **Should `SupplierDetailPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Movement Deletion Contract` and `Compensating Stock Movement Reversal`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Public Business API Decision` and `Brands Enforce Tenant Auth`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._