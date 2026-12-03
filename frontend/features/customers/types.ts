import type { OpeningBalancePaymentRecord } from "../profiles/types";

export type CustomerStatus = "Active" | "Inactive" | "Blocked";

export type CustomerType = "Wholesale" | "Retailer" | "Distributor" | "Other";

export type City =
  | "Lahore"
  | "Karachi"
  | "Rawalpindi"
  | "Faisalabad"
  | "Multan"
  | "Peshawar"
  | "Quetta"
  | "Gujranwala"
  | "Sialkot";

export type CustomerRoute =
  | "lahore-central"
  | "lahore-north"
  | "lahore-south"
  | "multan-road"
  | "intercity-gt"
  | "unassigned";

export type FixedPaymentTerms = "cod" | "7days" | "15days" | "30days" | "45days";
export type PaymentTerms = FixedPaymentTerms | `custom_${number}`;

export function isCustomPaymentTerms(value: string): value is `custom_${number}` {
  return /^custom_\d+$/.test(value);
}

export function getCustomPaymentDays(value: string): number | null {
  const match = /^custom_(\d+)$/.exec(value);
  if (!match) return null;
  const days = Number(match[1]);
  return Number.isInteger(days) && days >= 1 && days <= 365 ? days : null;
}

export type GracePeriod = "none" | "3days" | "5days" | "7days";

export type CreditStatus = "no-limit" | "within" | "near" | "exceeded";

export type Customer = {
  id: string;
  code: string;
  name: string;
  business: string;
  phone: string;
  altPhone: string;
  email: string;
  city: City;
  cityLabel: string;
  address: string;
  type: CustomerType;
  status: CustomerStatus;
  route: CustomerRoute;
  routeLabel: string;
  ntn: string;
  creditLimit: number;
  availableCredit: number;
  creditExposurePercent: number;
  creditStatus: CreditStatus;
  nearCreditLimit: boolean;
  creditLimitExceeded: boolean;
  paymentTerms: PaymentTerms | "";
  openingBalance: number;
  openingBalancePaid: number;
  remainingOpeningBalance: number;
  openingBalancePayments: OpeningBalancePaymentRecord[];
  gracePeriod: GracePeriod;
  notes: string;
  orders: number;
  totalPurchases: number;
  outstanding: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
};

export type BalanceFilter = "all" | "outstanding" | "clear";

export type CustomerSort =
  | "outstanding-desc"
  | "outstanding-asc"
  | "purchases-desc"
  | "name-asc"
  | "activity-desc";

export type CustomerFilters = {
  query: string;
  route: string;
  type: string;
  status: string;
  balance: BalanceFilter;
  sort: CustomerSort;
};

export type CustomerSummary = {
  total: number;
  active: number;
  activePct: number;
  routes: number;
  totalReceivable: number;
  receivableAccounts: number;
  overLimit: number;
};

export type CreateCustomerInput = {
  name: string;
  businessName: string;
  phone: string;
  altPhone: string;
  email: string;
  city: City;
  address: string;
  customerType: CustomerType;
  status: CustomerStatus;
  route: CustomerRoute;
  ntn: string;
  creditLimit: number;
  paymentTerms: PaymentTerms;
  openingBalance: number;
  gracePeriod: GracePeriod;
  notes: string;
};

export type UpdateCustomerInput = Omit<
  CreateCustomerInput,
  "openingBalance" | "gracePeriod"
> & {
  paymentTerms?: PaymentTerms;
};

export type CustomerDto = {
  _id: string;
  ledgerCode: string;
  name: string;
  businessName: string;
  phone: string;
  altPhone: string;
  email: string;
  city: City;
  cityLabel: string;
  address: string;
  customerType: CustomerType;
  status: CustomerStatus;
  route: CustomerRoute;
  routeLabel: string;
  ntn: string;
  creditLimit: number;
  availableCredit: number;
  creditExposurePercent: number;
  creditStatus: CreditStatus;
  nearCreditLimit: boolean;
  creditLimitExceeded: boolean;
  paymentTerms: PaymentTerms | "";
  openingBalance: number;
  openingBalancePaid: number;
  remainingOpeningBalance: number;
  openingBalancePayments: OpeningBalancePaymentRecord[];
  gracePeriod: GracePeriod;
  notes: string;
  orders: number;
  totalPurchases: number;
  outstanding: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
};
