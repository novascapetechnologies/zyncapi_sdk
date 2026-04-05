import type {
  ZyncApiResponse,
  FlwChargeRequest,
  FlwValidateChargeRequest,
  FlwTokenizedChargeRequest,
  FlwBulkTokenizedChargeRequest,
  FlwTransferRequest,
  FlwBulkTransferRequest,
  FlwBeneficiaryRequest,
  FlwVirtualCardRequest,
  FlwFundCardRequest,
  FlwWithdrawCardRequest,
  FlwVirtualAccountRequest,
  FlwBulkVirtualAccountRequest,
  FlwSubaccountRequest,
  FlwPayoutSubaccountRequest,
  FlwPaymentPlanRequest,
  FlwBillPaymentRequest,
  FlwBulkBillRequest,
  FlwOtpRequest,
  FlwValidateOtpRequest,
  FlwRefundRequest,
  FlwChargebackRequest,
  FlwCaptureChargeRequest,
  FlwBvnConsentRequest,
  FlwResolveAccountRequest,
} from "@zyncapi/types";
import type { BaseClient } from "../client";

// ─── Sub-resource classes ──────────────────────────────

class TransactionsResource {
  constructor(private client: BaseClient) {}

  async list(query?: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get("/v1/flutterwave/transactions", query);
  }

  async verify(id: string): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/flutterwave/transactions/${id}/verify`);
  }

  async verifyByRef(txRef: string): Promise<ZyncApiResponse> {
    return this.client.get("/v1/flutterwave/transactions/verify-by-ref", { tx_ref: txRef });
  }

  async fee(query: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get("/v1/flutterwave/transactions/fee", query);
  }

  async events(id: string): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/flutterwave/transactions/${id}/events`);
  }

  async resendHook(id: string): Promise<ZyncApiResponse> {
    return this.client.post(`/v1/flutterwave/transactions/${id}/resend-hook`);
  }

  async refund(id: string, params?: FlwRefundRequest): Promise<ZyncApiResponse> {
    return this.client.post(`/v1/flutterwave/transactions/${id}/refund`, params);
  }
}

class ChargesResource {
  constructor(private client: BaseClient) {}

  async create(params: FlwChargeRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/flutterwave/charges", params);
  }

  async validate(params: FlwValidateChargeRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/flutterwave/charges/validate", params);
  }

  async tokenized(params: FlwTokenizedChargeRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/flutterwave/charges/tokenized", params);
  }

  async bulkTokenized(params: FlwBulkTokenizedChargeRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/flutterwave/charges/tokenized/bulk", params);
  }

  async updateToken(token: string, params: Record<string, unknown>): Promise<ZyncApiResponse> {
    return this.client.put(`/v1/flutterwave/charges/tokenized/${token}`, params);
  }
}

class TransfersResource {
  constructor(private client: BaseClient) {}

  async create(params: FlwTransferRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/flutterwave/transfers", params);
  }

  async bulk(params: FlwBulkTransferRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/flutterwave/transfers/bulk", params);
  }

  async list(query?: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get("/v1/flutterwave/transfers", query);
  }

  async get(id: string): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/flutterwave/transfers/${id}`);
  }

  async retries(id: string): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/flutterwave/transfers/${id}/retries`);
  }

  async fee(query: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get("/v1/flutterwave/transfers/fee", query);
  }

  async rates(query: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get("/v1/flutterwave/transfers/rates", query);
  }
}

class BeneficiariesResource {
  constructor(private client: BaseClient) {}

  async create(params: FlwBeneficiaryRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/flutterwave/beneficiaries", params);
  }

  async list(query?: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get("/v1/flutterwave/beneficiaries", query);
  }

  async get(id: string): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/flutterwave/beneficiaries/${id}`);
  }

  async delete(id: string): Promise<ZyncApiResponse> {
    return this.client.delete(`/v1/flutterwave/beneficiaries/${id}`);
  }
}

class BanksResource {
  constructor(private client: BaseClient) {}

  async list(country: string): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/flutterwave/banks/${country}`);
  }

  async branches(bankId: string): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/flutterwave/banks/${bankId}/branches`);
  }

  async resolve(params: FlwResolveAccountRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/flutterwave/banks/resolve", params);
  }
}

class VirtualCardsResource {
  constructor(private client: BaseClient) {}

  async create(params: FlwVirtualCardRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/flutterwave/virtual-cards", params);
  }

  async list(query?: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get("/v1/flutterwave/virtual-cards", query);
  }

  async get(id: string): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/flutterwave/virtual-cards/${id}`);
  }

  async fund(id: string, params: FlwFundCardRequest): Promise<ZyncApiResponse> {
    return this.client.post(`/v1/flutterwave/virtual-cards/${id}/fund`, params);
  }

  async withdraw(id: string, params: FlwWithdrawCardRequest): Promise<ZyncApiResponse> {
    return this.client.post(`/v1/flutterwave/virtual-cards/${id}/withdraw`, params);
  }

  async terminate(id: string): Promise<ZyncApiResponse> {
    return this.client.put(`/v1/flutterwave/virtual-cards/${id}/terminate`);
  }

  async block(id: string): Promise<ZyncApiResponse> {
    return this.client.put(`/v1/flutterwave/virtual-cards/${id}/block`);
  }

  async unblock(id: string): Promise<ZyncApiResponse> {
    return this.client.put(`/v1/flutterwave/virtual-cards/${id}/unblock`);
  }

  async transactions(id: string, query?: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/flutterwave/virtual-cards/${id}/transactions`, query);
  }
}

class VirtualAccountsResource {
  constructor(private client: BaseClient) {}

  async create(params: FlwVirtualAccountRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/flutterwave/virtual-accounts", params);
  }

  async bulk(params: FlwBulkVirtualAccountRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/flutterwave/virtual-accounts/bulk", params);
  }

  async list(query?: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get("/v1/flutterwave/virtual-accounts", query);
  }

  async get(orderRef: string): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/flutterwave/virtual-accounts/${orderRef}`);
  }

  async updateBvn(orderRef: string, params: { bvn: string }): Promise<ZyncApiResponse> {
    return this.client.put(`/v1/flutterwave/virtual-accounts/${orderRef}/bvn`, params);
  }

  async close(orderRef: string): Promise<ZyncApiResponse> {
    return this.client.put(`/v1/flutterwave/virtual-accounts/${orderRef}`, { status: "inactive" });
  }
}

class SubaccountsResource {
  constructor(private client: BaseClient) {}

  async create(params: FlwSubaccountRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/flutterwave/subaccounts", params);
  }

  async list(query?: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get("/v1/flutterwave/subaccounts", query);
  }

  async get(id: string): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/flutterwave/subaccounts/${id}`);
  }

  async update(id: string, params: Record<string, unknown>): Promise<ZyncApiResponse> {
    return this.client.put(`/v1/flutterwave/subaccounts/${id}`, params);
  }

  async delete(id: string): Promise<ZyncApiResponse> {
    return this.client.delete(`/v1/flutterwave/subaccounts/${id}`);
  }
}

class PayoutSubaccountsResource {
  constructor(private client: BaseClient) {}

  async create(params: FlwPayoutSubaccountRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/flutterwave/payout-subaccounts", params);
  }

  async list(query?: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get("/v1/flutterwave/payout-subaccounts", query);
  }

  async get(id: string): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/flutterwave/payout-subaccounts/${id}`);
  }

  async update(id: string, params: Record<string, unknown>): Promise<ZyncApiResponse> {
    return this.client.put(`/v1/flutterwave/payout-subaccounts/${id}`, params);
  }

  async transactions(id: string, query?: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/flutterwave/payout-subaccounts/${id}/transactions`, query);
  }

  async balances(id: string, query?: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/flutterwave/payout-subaccounts/${id}/balances`, query);
  }
}

class PaymentPlansResource {
  constructor(private client: BaseClient) {}

  async create(params: FlwPaymentPlanRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/flutterwave/payment-plans", params);
  }

  async list(query?: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get("/v1/flutterwave/payment-plans", query);
  }

  async get(id: string): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/flutterwave/payment-plans/${id}`);
  }

  async update(id: string, params: Record<string, unknown>): Promise<ZyncApiResponse> {
    return this.client.put(`/v1/flutterwave/payment-plans/${id}`, params);
  }

  async cancel(id: string): Promise<ZyncApiResponse> {
    return this.client.put(`/v1/flutterwave/payment-plans/${id}/cancel`);
  }
}

class SubscriptionsResource {
  constructor(private client: BaseClient) {}

  async list(query?: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get("/v1/flutterwave/subscriptions", query);
  }

  async get(id: string): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/flutterwave/subscriptions/${id}`);
  }

  async activate(id: string): Promise<ZyncApiResponse> {
    return this.client.put(`/v1/flutterwave/subscriptions/${id}/activate`);
  }

  async cancel(id: string): Promise<ZyncApiResponse> {
    return this.client.put(`/v1/flutterwave/subscriptions/${id}/cancel`);
  }
}

class BillsResource {
  constructor(private client: BaseClient) {}

  async pay(params: FlwBillPaymentRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/flutterwave/bills", params);
  }

  async bulk(params: FlwBulkBillRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/flutterwave/bills/bulk", params);
  }

  async categories(query?: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get("/v1/flutterwave/bills/categories", query);
  }

  async validate(itemCode: string, billerCode: string, customer: string): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/flutterwave/bills/validate/${itemCode}/${billerCode}/${customer}`);
  }

  async history(query?: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get("/v1/flutterwave/bills/history", query);
  }

  async summary(query?: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get("/v1/flutterwave/bills/summary", query);
  }
}

class OtpResource {
  constructor(private client: BaseClient) {}

  async generate(params: FlwOtpRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/flutterwave/otp", params);
  }

  async validate(reference: string, params: FlwValidateOtpRequest): Promise<ZyncApiResponse> {
    return this.client.post(`/v1/flutterwave/otp/${reference}/validate`, params);
  }
}

class ChargebacksResource {
  constructor(private client: BaseClient) {}

  async list(query?: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get("/v1/flutterwave/chargebacks", query);
  }

  async get(id: string): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/flutterwave/chargebacks/${id}`);
  }

  async respond(id: string, params: FlwChargebackRequest): Promise<ZyncApiResponse> {
    return this.client.put(`/v1/flutterwave/chargebacks/${id}`, params);
  }
}

class BvnResource {
  constructor(private client: BaseClient) {}

  async consent(params: FlwBvnConsentRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/flutterwave/bvn/consent", params);
  }

  async verify(reference: string): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/flutterwave/bvn/verify/${reference}`);
  }

  async status(reference: string): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/flutterwave/bvn/status/${reference}`);
  }
}

class PreauthResource {
  constructor(private client: BaseClient) {}

  async create(params: FlwChargeRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/flutterwave/preauth", params);
  }

  async capture(id: string, params: FlwCaptureChargeRequest): Promise<ZyncApiResponse> {
    return this.client.post(`/v1/flutterwave/preauth/${id}/capture`, params);
  }

  async refund(id: string, params?: FlwRefundRequest): Promise<ZyncApiResponse> {
    return this.client.post(`/v1/flutterwave/preauth/${id}/refund`, params);
  }

  async void_(id: string): Promise<ZyncApiResponse> {
    return this.client.post(`/v1/flutterwave/preauth/${id}/void`);
  }
}

// ─── Main Flutterwave Resource ─────────────────────────

export class FlutterwaveResource {
  readonly transactions: TransactionsResource;
  readonly charges: ChargesResource;
  readonly transfers: TransfersResource;
  readonly beneficiaries: BeneficiariesResource;
  readonly banks: BanksResource;
  readonly virtualCards: VirtualCardsResource;
  readonly virtualAccounts: VirtualAccountsResource;
  readonly subaccounts: SubaccountsResource;
  readonly payoutSubaccounts: PayoutSubaccountsResource;
  readonly paymentPlans: PaymentPlansResource;
  readonly subscriptions: SubscriptionsResource;
  readonly bills: BillsResource;
  readonly otp: OtpResource;
  readonly chargebacks: ChargebacksResource;
  readonly bvn: BvnResource;
  readonly preauth: PreauthResource;

  constructor(client: BaseClient) {
    this.transactions = new TransactionsResource(client);
    this.charges = new ChargesResource(client);
    this.transfers = new TransfersResource(client);
    this.beneficiaries = new BeneficiariesResource(client);
    this.banks = new BanksResource(client);
    this.virtualCards = new VirtualCardsResource(client);
    this.virtualAccounts = new VirtualAccountsResource(client);
    this.subaccounts = new SubaccountsResource(client);
    this.payoutSubaccounts = new PayoutSubaccountsResource(client);
    this.paymentPlans = new PaymentPlansResource(client);
    this.subscriptions = new SubscriptionsResource(client);
    this.bills = new BillsResource(client);
    this.otp = new OtpResource(client);
    this.chargebacks = new ChargebacksResource(client);
    this.bvn = new BvnResource(client);
    this.preauth = new PreauthResource(client);
  }
}
