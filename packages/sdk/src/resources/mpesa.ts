import type {
  ZyncApiResponse,
  StkPushRequest,
  StkPushResult,
  StkQueryRequest,
  StkQueryResult,
  C2bRegisterRequest,
  C2bRegisterResult,
  C2bSimulateRequest,
  C2bSimulateResult,
  B2cRequest,
  B2cResult,
  B2bPaybillRequest,
  B2bPaybillResult,
  B2bBuyGoodsRequest,
  B2bBuyGoodsResult,
  ReversalRequest,
  ReversalResult,
  TransactionStatusRequest,
  TransactionStatusResult,
  AccountBalanceRequest,
  AccountBalanceResult,
} from "@zyncapi/types";
import type { BaseClient } from "../client";

export class MpesaResource {
  constructor(private client: BaseClient) {}

  /** Initiate an M-PESA STK Push (Lipa Na M-PESA Online). */
  async stkPush(params: StkPushRequest): Promise<ZyncApiResponse<StkPushResult>> {
    return this.client.post("/v1/mpesa/stkpush", params);
  }

  /** Query the status of an STK Push transaction. */
  async stkPushQuery(params: StkQueryRequest): Promise<ZyncApiResponse<StkQueryResult>> {
    return this.client.post("/v1/mpesa/stkpush-query", params);
  }

  /** Register C2B confirmation and validation URLs. */
  async c2bRegister(params: C2bRegisterRequest): Promise<ZyncApiResponse<C2bRegisterResult>> {
    return this.client.post("/v1/mpesa/c2b/register", params);
  }

  /** Simulate a C2B payment (sandbox only). */
  async c2bSimulate(params: C2bSimulateRequest): Promise<ZyncApiResponse<C2bSimulateResult>> {
    return this.client.post("/v1/mpesa/c2b/simulate", params);
  }

  /** Send money from business to customer (B2C). */
  async b2c(params: B2cRequest): Promise<ZyncApiResponse<B2cResult>> {
    return this.client.post("/v1/mpesa/b2c", params);
  }

  /** Make a business-to-business PayBill payment. */
  async b2bPaybill(params: B2bPaybillRequest): Promise<ZyncApiResponse<B2bPaybillResult>> {
    return this.client.post("/v1/mpesa/b2b/paybill", params);
  }

  /** Make a business-to-business Buy Goods payment. */
  async b2bBuyGoods(params: B2bBuyGoodsRequest): Promise<ZyncApiResponse<B2bBuyGoodsResult>> {
    return this.client.post("/v1/mpesa/b2b/buygoods", params);
  }

  /** Reverse an M-PESA transaction. */
  async reversal(params: ReversalRequest): Promise<ZyncApiResponse<ReversalResult>> {
    return this.client.post("/v1/mpesa/reversal", params);
  }

  /** Query the status of a transaction. */
  async transactionStatus(params: TransactionStatusRequest): Promise<ZyncApiResponse<TransactionStatusResult>> {
    return this.client.post("/v1/mpesa/transaction-status", params);
  }

  /** Check account balance. */
  async accountBalance(params: AccountBalanceRequest): Promise<ZyncApiResponse<AccountBalanceResult>> {
    return this.client.post("/v1/mpesa/account-balance", params);
  }
}
