import type {
  ZyncApiResponse,
  PinCheckRequest,
  PinCheckResult,
  InvoiceCheckRequest,
  InvoiceCheckResult,
  TotReturnRequest,
  TotReturnResult,
  WhtPrnRequest,
  WhtPrnResult,
  NilReturnRequest,
  NilReturnResult,
} from "@zyncapi/types";
import type { BaseClient } from "../client";

export class KraResource {
  constructor(private client: BaseClient) {}

  /** Validate a KRA PIN and retrieve taxpayer details. */
  async checkPin(params: PinCheckRequest): Promise<ZyncApiResponse<PinCheckResult>> {
    return this.client.post("/v1/kra/pin-checker", params);
  }

  /** Verify an eTIMS invoice and retrieve its details. */
  async checkInvoice(params: InvoiceCheckRequest): Promise<ZyncApiResponse<InvoiceCheckResult>> {
    return this.client.post("/v1/kra/invoice-checker", params);
  }

  /** Submit a Turnover Tax (TOT) return and get a PRN. */
  async submitTotReturn(params: TotReturnRequest): Promise<ZyncApiResponse<TotReturnResult>> {
    return this.client.post("/v1/kra/tot-return", params);
  }

  /** Generate a Withholding Tax Payment Registration Number (PRN). */
  async submitWhtPrn(params: WhtPrnRequest): Promise<ZyncApiResponse<WhtPrnResult>> {
    return this.client.post("/v1/kra/wht-prn", params);
  }

  /** File a Nil Return for a given tax obligation. */
  async submitNilReturn(params: NilReturnRequest): Promise<ZyncApiResponse<NilReturnResult>> {
    return this.client.post("/v1/kra/nil-return", params);
  }
}
