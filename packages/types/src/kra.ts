// ─── KRA PIN Checker ───────────────────────────────────

export interface PinCheckRequest {
  pin: string;
}

export interface PinCheckResult {
  pin: string;
  taxpayerName: string;
  taxpayerType: "Individual" | "Non Individual";
  pinStatus: "Active" | "Suspended" | "Cancelled" | "Stopped";
  isValid: boolean;
}

// ─── KRA Invoice Checker ───────────────────────────────

export interface InvoiceCheckRequest {
  invoiceNumber: string;
  invoiceDate: string;
}

export interface InvoiceCheckResult {
  salesDate: string;
  transmissionDate: string;
  invoiceDate: string;
  totalItemCount: number;
  supplierPin: string;
  supplierName: string;
  deviceSerialNumber: string;
  customerPin: string | null;
  customerName: string | null;
  controlUnitInvoiceNumber: string;
  traderSystemInvoiceNumber: string;
  totalInvoiceAmount: number;
  totalTaxableAmount: number;
  totalTaxAmount: number;
  exemptionCertificateNo: string | null;
  totalDiscountAmount: number;
  itemDetails: unknown[];
}

// ─── KRA TOT Return ────────────────────────────────────

export interface TotReturnRequest {
  taxpayerPin: string;
  month: string;
  year: string;
  grossTurnover: number;
}

export interface TotReturnResult {
  ackNumber: string;
  prn: string;
  computedTax: number;
  utilizedCredit: number;
  taxPayable: number;
}

// ─── KRA WHT PRN Generation ───────────────────────────

export interface WhtTransactionDetail {
  natureOfTransaction: "WHT_3000" | "WHT_0900" | "WHT_0401";
  residentialStatus: "R" | "NR";
  country: string;
  paymentDate: string;
  withholdeePin: string;
  invoiceNo: string;
  invoiceDate: string;
  grossAmount: number;
  taxRate: number;
  taxAmount: number;
  withholdeeName: string;
  withholdeeEmail: string;
  withholdeeAddress: string;
}

export interface WhtTransactionHeader {
  withholderPin: string;
  transactionUniqueNo: string;
  noOfTransactions: number;
  taxObligation: string;
  taxPeriodFrom: string;
  taxPeriodTo: string;
  totalGrossAmount: number;
  totalTaxAmount: number;
}

export interface WhtPrnRequest {
  transactionHeader: WhtTransactionHeader;
  transactionDetails: WhtTransactionDetail[];
}

export interface WhtPrnResult {
  prnNumber: string;
  prnDate: string;
  prnAmount: number;
}

// ─── KRA Nil Return ────────────────────────────────────

export type NilReturnObligationCode = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8";

export interface NilReturnRequest {
  taxpayerPin: string;
  obligationCode: NilReturnObligationCode;
  month: string;
  year: string;
}

export interface NilReturnResult {
  ackNumber: string;
}
