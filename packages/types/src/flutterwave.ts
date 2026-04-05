// ─── Flutterwave types ─────────────────────────────────
// Flutterwave is a proxy-style integration — the SDK passes through
// Flutterwave's native request/response shapes. Types here are for
// the most commonly used endpoints. Additional fields are accepted
// via [key: string]: unknown on request types.

// ─── Charges ───────────────────────────────────────────

export type FlwChargeType =
  | "card"
  | "mpesa"
  | "mobile_money_ghana"
  | "mobile_money_uganda"
  | "mobile_money_franco"
  | "mobile_money_zambia"
  | "mobile_money_tanzania"
  | "mobile_money_rwanda"
  | "ussd"
  | "mono"
  | "account-ach-uk"
  | "ach_payment"
  | "bank_transfer"
  | "voucher_payment"
  | "enaira"
  | "applepay"
  | "fawry_pay"
  | "googlepay";

export interface FlwChargeRequest {
  type: FlwChargeType;
  tx_ref: string;
  amount: number;
  currency: string;
  email: string;
  [key: string]: unknown;
}

export interface FlwValidateChargeRequest {
  otp: string;
  flw_ref: string;
  type?: string;
}

// ─── Tokenized Charges ─────────────────────────────────

export interface FlwTokenizedChargeRequest {
  token: string;
  currency: string;
  country: string;
  amount: number;
  email: string;
  tx_ref: string;
  [key: string]: unknown;
}

export interface FlwBulkTokenizedChargeRequest {
  title: string;
  retry_strategy: {
    retry_currency_code: string;
    retry_amount: number;
  };
  bulk_data: Record<string, unknown>[];
  [key: string]: unknown;
}

// ─── Transfers ─────────────────────────────────────────

export interface FlwTransferRequest {
  account_bank: string;
  account_number: string;
  amount: number;
  narration: string;
  currency: string;
  reference: string;
  [key: string]: unknown;
}

export interface FlwBulkTransferRequest {
  title: string;
  bulk_data: Record<string, unknown>[];
  [key: string]: unknown;
}

// ─── Beneficiaries ─────────────────────────────────────

export interface FlwBeneficiaryRequest {
  account_number: string;
  account_bank: string;
  beneficiary_name: string;
}

// ─── Virtual Cards ─────────────────────────────────────

export interface FlwVirtualCardRequest {
  currency: string;
  amount: number;
  billing_name: string;
  billing_address: string;
  billing_city: string;
  billing_state: string;
  billing_postal_code: string;
  billing_country: string;
  [key: string]: unknown;
}

export interface FlwFundCardRequest {
  debit_currency: string;
  amount: number;
}

export interface FlwWithdrawCardRequest {
  amount: number;
}

// ─── Virtual Account Numbers ───────────────────────────

export interface FlwVirtualAccountRequest {
  email: string;
  tx_ref: string;
  amount: number;
  [key: string]: unknown;
}

export interface FlwBulkVirtualAccountRequest {
  accounts: number;
  email: string;
  is_permanent: boolean;
  tx_ref: string;
  [key: string]: unknown;
}

// ─── Collection Subaccounts ────────────────────────────

export interface FlwSubaccountRequest {
  account_bank: string;
  account_number: string;
  business_name: string;
  business_email: string;
  business_contact: string;
  business_contact_mobile: string;
  business_mobile: string;
  country: string;
  split_type: "flat" | "percentage";
  split_value: number;
  [key: string]: unknown;
}

// ─── Payout Subaccounts ────────────────────────────────

export interface FlwPayoutSubaccountRequest {
  account_name: string;
  email: string;
  mobilenumber: string;
  country: string;
}

// ─── Payment Plans ─────────────────────────────────────

export interface FlwPaymentPlanRequest {
  amount: number;
  name: string;
  interval: "daily" | "weekly" | "monthly" | "yearly";
  duration: number;
}

// ─── Bill Payments ─────────────────────────────────────

export interface FlwBillPaymentRequest {
  country: string;
  customer_id: string;
  reference: string;
  amount: number;
  [key: string]: unknown;
}

export interface FlwBulkBillRequest {
  bulk_reference: string;
  callback_url: string;
  bulk_data: Record<string, unknown>[];
  [key: string]: unknown;
}

// ─── OTP ───────────────────────────────────────────────

export interface FlwOtpRequest {
  length: number;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  sender: string;
  send: boolean;
  medium: ("email" | "whatsapp" | "sms")[];
  expiry: number;
}

export interface FlwValidateOtpRequest {
  otp: string;
}

// ─── Transaction Refund ────────────────────────────────

export interface FlwRefundRequest {
  amount?: number;
}

// ─── Chargebacks ───────────────────────────────────────

export interface FlwChargebackRequest {
  action: "accept" | "decline";
  comment?: string;
}

// ─── Preauthorization ──────────────────────────────────

export interface FlwCaptureChargeRequest {
  amount: number;
}

// ─── BVN ───────────────────────────────────────────────

export interface FlwBvnConsentRequest {
  bvn: string;
  firstname: string;
  lastname: string;
  redirect_url: string;
  [key: string]: unknown;
}

// ─── Account Resolution ────────────────────────────────

export interface FlwResolveAccountRequest {
  account_number: string;
  account_bank: string;
}

// ─── Generic Flutterwave Response ──────────────────────
// Flutterwave responses are passed through as-is inside
// the ZyncApiResponse wrapper. The `data` field in
// ZyncApiResponse will contain the Flutterwave response.

export interface FlwPageInfo {
  total: number;
  current_page: number;
  total_pages: number;
}
