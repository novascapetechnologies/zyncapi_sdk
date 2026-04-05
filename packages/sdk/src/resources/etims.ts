import type {
  ZyncApiResponse,
  EtimsSinceParams,
  EtimsInitializeRequest,
  EtimsBranchUserRequest,
  EtimsInsuranceRequest,
  EtimsCustomerLookupRequest,
  EtimsCustomerSaveRequest,
  EtimsItemSaveRequest,
  EtimsItemCompositionRequest,
  EtimsInvoiceCreateRequest,
  EtimsInvoiceDetailRequest,
  EtimsPurchaseSubmitRequest,
  EtimsStockInitializeRequest,
  EtimsStockRecordRequest,
  EtimsImportConvertRequest,
} from "@zyncapi/types";
import type { BaseClient } from "../client";

function sinceQuery(params?: EtimsSinceParams): Record<string, string> | undefined {
  if (params?.since) return { since: params.since };
  return undefined;
}

export class EtimsResource {
  constructor(private client: BaseClient) {}

  // ─── Setup ─────────────────────────────────────────

  /** Initialize a device with eTIMS. */
  async initialize(params: EtimsInitializeRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/etims/setup/initialize", params);
  }

  /** List registered branches. */
  async listBranches(params?: EtimsSinceParams): Promise<ZyncApiResponse> {
    return this.client.get("/v1/etims/setup/branches", sinceQuery(params));
  }

  /** Save or update a branch user. */
  async saveBranchUser(params: EtimsBranchUserRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/etims/setup/users", params);
  }

  /** Save or update an insurance entry. */
  async saveInsurance(params: EtimsInsuranceRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/etims/setup/insurance", params);
  }

  // ─── Customers ─────────────────────────────────────

  /** Look up a customer by KRA PIN. */
  async lookupCustomer(params: EtimsCustomerLookupRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/etims/customers/lookup", params);
  }

  /** Save or update a customer record. */
  async saveCustomer(params: EtimsCustomerSaveRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/etims/customers/save", params);
  }

  /** Get taxpayer information. */
  async taxpayerInfo(params?: EtimsSinceParams): Promise<ZyncApiResponse> {
    return this.client.get("/v1/etims/customers/taxpayer", sinceQuery(params));
  }

  // ─── Items ─────────────────────────────────────────

  /** List registered items. */
  async listItems(params?: EtimsSinceParams): Promise<ZyncApiResponse> {
    return this.client.get("/v1/etims/items/list", sinceQuery(params));
  }

  /** Save or update an item. */
  async saveItem(params: EtimsItemSaveRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/etims/items/save", params);
  }

  /** Save an item composition (BOM). */
  async saveItemComposition(params: EtimsItemCompositionRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/etims/items/composition", params);
  }

  // ─── Invoices / Sales ──────────────────────────────

  /** Create and submit an invoice to eTIMS. */
  async createInvoice(params: EtimsInvoiceCreateRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/etims/invoices/create", params);
  }

  /** List sales/invoices. */
  async listSales(params?: EtimsSinceParams): Promise<ZyncApiResponse> {
    return this.client.get("/v1/etims/invoices/list", sinceQuery(params));
  }

  /** Get invoice detail by number. */
  async getInvoice(params: EtimsInvoiceDetailRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/etims/invoices/detail", params);
  }

  // ─── Purchases ─────────────────────────────────────

  /** List received purchases. */
  async listPurchases(params?: EtimsSinceParams): Promise<ZyncApiResponse> {
    return this.client.get("/v1/etims/purchases/list", sinceQuery(params));
  }

  /** Submit a purchase record. */
  async submitPurchase(params: EtimsPurchaseSubmitRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/etims/purchases/submit", params);
  }

  // ─── Stock ─────────────────────────────────────────

  /** Initialize opening stock for an item. */
  async initializeStock(params: EtimsStockInitializeRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/etims/stock/initialize", params);
  }

  /** Record a stock movement. */
  async recordStock(params: EtimsStockRecordRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/etims/stock/record", params);
  }

  /** List stock movements. */
  async listStockMovements(params?: EtimsSinceParams): Promise<ZyncApiResponse> {
    return this.client.get("/v1/etims/stock/movements", sinceQuery(params));
  }

  // ─── Codes ─────────────────────────────────────────

  /** List eTIMS code sets. */
  async listCodes(params?: EtimsSinceParams): Promise<ZyncApiResponse> {
    return this.client.get("/v1/etims/codes/list", sinceQuery(params));
  }

  /** List item classifications. */
  async listClassifications(params?: EtimsSinceParams): Promise<ZyncApiResponse> {
    return this.client.get("/v1/etims/codes/classifications", sinceQuery(params));
  }

  /** List eTIMS notices. */
  async listNotices(params?: EtimsSinceParams): Promise<ZyncApiResponse> {
    return this.client.get("/v1/etims/codes/notices", sinceQuery(params));
  }

  // ─── Imports ───────────────────────────────────────

  /** List declared imports. */
  async listImports(params?: EtimsSinceParams): Promise<ZyncApiResponse> {
    return this.client.get("/v1/etims/imports/list", sinceQuery(params));
  }

  /** Convert an import declaration to a local item. */
  async convertImport(params: EtimsImportConvertRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/etims/imports/convert", params);
  }
}
