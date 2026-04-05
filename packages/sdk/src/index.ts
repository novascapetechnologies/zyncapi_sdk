import { BaseClient, type ClientConfig } from "./client";
import { KraResource } from "./resources/kra";
import { MpesaResource } from "./resources/mpesa";
import { FlutterwaveResource } from "./resources/flutterwave";
import { EtimsResource } from "./resources/etims";
import { ShaResource } from "./resources/sha";
import { GlovoResource } from "./resources/glovo";

export interface ZyncAPIConfig {
  /** Your ZyncAPI key (zk_live_... or zk_sandbox_...) */
  apiKey: string;
  /** Base URL override (defaults to https://api.zyncapi.com) */
  baseUrl?: string;
  /** Request timeout in milliseconds (defaults to 30000) */
  timeout?: number;
}

export class ZyncAPI {
  private readonly client: BaseClient;

  /** KRA tax authority endpoints (PIN checker, invoice checker, TOT, WHT, Nil returns) */
  readonly kra: KraResource;
  /** M-PESA mobile money endpoints (STK Push, C2B, B2C, B2B, reversals, status, balance) */
  readonly mpesa: MpesaResource;
  /** Flutterwave payment endpoints (charges, transfers, virtual cards, bills, OTP, etc.) */
  readonly flutterwave: FlutterwaveResource;
  /** eTIMS electronic tax invoice endpoints (invoices, purchases, stock, items, codes) */
  readonly etims: EtimsResource;
  /** SHA (Social Health Authority) endpoints (eligibility, claims, terminology, clients) */
  readonly sha: ShaResource;
  /** Glovo Partners endpoints (orders, catalog, outlets, promotions) */
  readonly glovo: GlovoResource;

  constructor(config: ZyncAPIConfig) {
    this.client = new BaseClient(config);
    this.kra = new KraResource(this.client);
    this.mpesa = new MpesaResource(this.client);
    this.flutterwave = new FlutterwaveResource(this.client);
    this.etims = new EtimsResource(this.client);
    this.sha = new ShaResource(this.client);
    this.glovo = new GlovoResource(this.client);
  }
}

// Re-export everything developers need
export { ZyncAPIError } from "./errors";
export type { ZyncAPIConfig as ZyncConfig };
export type * from "@zyncapi/types";

// Default export for convenience
export default ZyncAPI;
