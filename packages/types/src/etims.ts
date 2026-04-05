// ─── eTIMS Request/Response Types ──────────────────────
// Public-facing types for the eTIMS (Electronic Tax Invoice
// Management System) integration.

// ─── Common ────────────────────────────────────────────

export interface EtimsSinceParams {
  since?: string;
}

// ─── Setup ─────────────────────────────────────────────

export interface EtimsInitializeRequest {
  deviceSerialNumber: string;
}

export interface EtimsBranchUserRequest {
  userId: string;
  userName: string;
  password: string;
  address?: string;
  phone?: string;
  authorityCode?: string;
  remark?: string;
  isActive?: boolean;
}

export interface EtimsInsuranceRequest {
  insuranceCode: string;
  insuranceName: string;
  premiumRate: number;
  isActive?: boolean;
}

// ─── Customers ─────────────────────────────────────────

export interface EtimsCustomerLookupRequest {
  customerPin: string;
}

export interface EtimsCustomerSaveRequest {
  customerNumber: string;
  customerPin: string;
  customerName: string;
  address?: string;
  phone?: string;
  email?: string;
  fax?: string;
  isActive?: boolean;
  remark?: string;
}

// ─── Items ─────────────────────────────────────────────

export type EtimsItemType = "raw_material" | "finished_product" | "service";
export type EtimsTaxType = "A" | "B" | "C" | "D" | "E";

export interface EtimsItemSaveRequest {
  classificationCode: string;
  itemCode: string;
  itemType: EtimsItemType;
  name: string;
  standardName?: string;
  originCountry: string;
  packagingUnit: string;
  quantityUnit: string;
  taxType: EtimsTaxType;
  batchNumber?: string;
  barcode?: string;
  unitPrice: number;
  groupPrice1?: number;
  groupPrice2?: number;
  groupPrice3?: number;
  groupPrice4?: number;
  groupPrice5?: number;
  additionalInfo?: string;
  safetyQuantity?: number;
  insuranceApplicable?: boolean;
  isActive?: boolean;
}

export interface EtimsItemCompositionRequest {
  itemCode: string;
  componentItemCode: string;
  componentQuantity: number;
}

// ─── Invoices / Sales ──────────────────────────────────

export type EtimsReceiptType = "sale" | "credit_note" | "proforma" | "S" | "R" | "P";
export type EtimsPaymentMethod = "cash" | "credit" | "cheque" | "bank_transfer" | "mobile_money" | "01" | "02" | "03" | "04" | "05";
export type EtimsInvoiceStatus = "approved" | "cancelled" | "credit_noted" | "02" | "04" | "05";

export interface EtimsInvoiceItem {
  sequence?: number;
  itemCode?: string;
  classificationCode: string;
  name: string;
  barcode?: string;
  packagingUnit: string;
  package: number;
  quantityUnit: string;
  quantity: number;
  unitPrice: number;
  supplyAmount: number;
  discountRate?: number;
  discountAmount?: number;
  insuranceCode?: string;
  insuranceName?: string;
  insuranceRate?: number;
  insuranceAmount?: number;
  taxType: EtimsTaxType;
  taxableAmount: number;
  taxAmount: number;
  totalAmount: number;
}

export interface EtimsInvoiceReceipt {
  customerPin?: string;
  customerPhone?: string;
  publishedAt: string;
  tradeName?: string;
  address?: string;
  headerMessage?: string;
  footerMessage?: string;
  purchaseAccepted?: boolean;
}

export interface EtimsInvoiceCreateRequest {
  invoiceNumber: number;
  traderInvoiceNumber: string | number;
  originalInvoiceNumber?: number;
  customerPin?: string;
  customerName?: string;
  salesType?: string;
  receiptType: EtimsReceiptType;
  paymentMethod: EtimsPaymentMethod;
  invoiceStatus: EtimsInvoiceStatus;
  saleDate: string;
  validatedAt: string;
  stockReleasedAt?: string;
  cancelRequestedAt?: string;
  cancelledAt?: string;
  creditNoteDate?: string;
  creditNoteReason?: string;
  totalItems: number;
  taxableAmountA?: number;
  taxableAmountB?: number;
  taxableAmountC?: number;
  taxableAmountD?: number;
  taxableAmountE?: number;
  taxRateA?: number;
  taxRateB?: number;
  taxRateC?: number;
  taxRateD?: number;
  taxRateE?: number;
  taxAmountA?: number;
  taxAmountB?: number;
  taxAmountC?: number;
  taxAmountD?: number;
  taxAmountE?: number;
  totalTaxableAmount: number;
  totalTaxAmount: number;
  totalAmount: number;
  purchaseAccepted?: boolean;
  remark?: string;
  receipt?: EtimsInvoiceReceipt;
  items: EtimsInvoiceItem[];
}

export interface EtimsInvoiceDetailRequest {
  invoiceNumber: string | number;
}

// ─── Purchases ─────────────────────────────────────────

export interface EtimsPurchaseItem {
  sequence?: number;
  itemCode?: string;
  classificationCode: string;
  name: string;
  barcode?: string;
  supplierClassificationCode?: string;
  supplierItemCode?: string;
  supplierItemName?: string;
  packagingUnit: string;
  package: number;
  quantityUnit: string;
  quantity: number;
  unitPrice: number;
  supplyAmount: number;
  discountRate?: number;
  discountAmount?: number;
  taxableAmount: number;
  taxType: EtimsTaxType;
  taxAmount: number;
  totalAmount: number;
  expiryDate?: string;
}

export type EtimsPurchaseReceiptType = "purchase" | "credit_note" | "P" | "R";

export interface EtimsPurchaseSubmitRequest {
  invoiceNumber: number;
  originalInvoiceNumber?: number;
  supplierPin?: string;
  supplierBranchId?: string;
  supplierName?: string;
  supplierInvoiceNumber?: number;
  registrationType?: "manual" | "auto" | "M" | "A";
  purchaseType?: string;
  receiptType: EtimsPurchaseReceiptType;
  paymentMethod: EtimsPaymentMethod;
  purchaseStatus: EtimsInvoiceStatus;
  validatedAt?: string;
  purchaseDate: string;
  warehousingDate?: string;
  cancelRequestedAt?: string;
  cancelledAt?: string;
  creditNoteDate?: string;
  totalItems: number;
  taxableAmountA?: number;
  taxableAmountB?: number;
  taxableAmountC?: number;
  taxableAmountD?: number;
  taxableAmountE?: number;
  taxRateA?: number;
  taxRateB?: number;
  taxRateC?: number;
  taxRateD?: number;
  taxRateE?: number;
  taxAmountA?: number;
  taxAmountB?: number;
  taxAmountC?: number;
  taxAmountD?: number;
  taxAmountE?: number;
  totalTaxableAmount: number;
  totalTaxAmount: number;
  totalAmount: number;
  remark?: string;
  items: EtimsPurchaseItem[];
}

// ─── Stock ─────────────────────────────────────────────

export interface EtimsStockInitializeRequest {
  itemCode: string;
  remainingQuantity: number;
}

export interface EtimsStockItem {
  sequence?: number;
  itemCode?: string;
  classificationCode: string;
  name: string;
  barcode?: string;
  packagingUnit: string;
  package: number;
  quantityUnit: string;
  quantity: number;
  expiryDate?: string;
  unitPrice: number;
  supplyAmount: number;
  discountAmount?: number;
  taxableAmount: number;
  taxType: EtimsTaxType;
  taxAmount: number;
  totalAmount: number;
}

export interface EtimsStockRecordRequest {
  sarNumber: number;
  originalSarNumber: number;
  registrationType?: "manual" | "auto" | "M" | "A";
  customerPin?: string;
  customerName?: string;
  customerBranchId?: string;
  movementType: string;
  occurredDate: string;
  totalItems: number;
  totalTaxableAmount: number;
  totalTaxAmount: number;
  totalAmount: number;
  remark?: string;
  items: EtimsStockItem[];
}

// ─── Imports ───────────────────────────────────────────

export interface EtimsImportConvertRequest {
  taskCode: string;
  declarationDate: string;
  sequence: number;
  hsCode: string;
  classificationCode: string;
  itemCode: string;
  importStatus: string;
  remark?: string;
}

// ─── Generic eTIMS response data ───────────────────────
// eTIMS responses vary by endpoint. The ZyncApiResponse
// wrapper contains the normalized data.

export interface EtimsResponseMeta {
  kraResultCode: string;
  kraMessage: string;
}
