// ─── STK Push ──────────────────────────────────────────

export interface StkPushRequest {
  PhoneNumber: string;
  Amount: number;
  AccountReference: string;
  TransactionDesc: string;
  CallBackURL: string;
  TransactionType?: "CustomerPayBillOnline" | "CustomerBuyGoodsOnline";
}

export interface StkPushResult {
  MerchantRequestID: string;
  CheckoutRequestID: string;
  ResponseCode: string;
  ResponseDescription: string;
  CustomerMessage: string;
}

// ─── STK Push Query ────────────────────────────────────

export interface StkQueryRequest {
  CheckoutRequestID: string;
}

export interface StkQueryResult {
  ResponseCode: string;
  ResponseDescription: string;
  MerchantRequestID: string;
  CheckoutRequestID: string;
  ResultCode: string;
  ResultDesc: string;
}

// ─── C2B Register URLs ─────────────────────────────────

export interface C2bRegisterRequest {
  ResponseType: "Completed" | "Cancelled";
  ConfirmationURL: string;
  ValidationURL: string;
}

export interface C2bRegisterResult {
  OriginatorCoversationID: string;
  ResponseCode: string;
  ResponseDescription: string;
}

// ─── C2B Simulate ──────────────────────────────────────

export interface C2bSimulateRequest {
  CommandID: "CustomerPayBillOnline" | "CustomerBuyGoodsOnline";
  Amount: number;
  Msisdn: string;
  BillRefNumber?: string;
}

export interface C2bSimulateResult {
  OriginatorCoversationID: string;
  ResponseCode: string;
  ResponseDescription: string;
}

// ─── B2C Payment ───────────────────────────────────────

export interface B2cRequest {
  CommandID: "BusinessPayment" | "SalaryPayment" | "PromotionPayment";
  Amount: number;
  PartyB: string;
  Remarks: string;
  QueueTimeOutURL: string;
  ResultURL: string;
  Occassion?: string;
}

export interface B2cResult {
  ConversationID: string;
  OriginatorConversationID: string;
  ResponseCode: string;
  ResponseDescription: string;
}

// ─── B2B PayBill ───────────────────────────────────────

export interface B2bPaybillRequest {
  Amount: number;
  PartyB: string;
  AccountReference: string;
  Remarks: string;
  QueueTimeOutURL: string;
  ResultURL: string;
  Requester?: string;
}

export interface B2bPaybillResult {
  OriginatorConversationID: string;
  ConversationID: string;
  ResponseCode: string;
  ResponseDescription: string;
}

// ─── B2B Buy Goods ─────────────────────────────────────

export interface B2bBuyGoodsRequest {
  Amount: number;
  PartyB: string;
  AccountReference?: string;
  Remarks: string;
  QueueTimeOutURL: string;
  ResultURL: string;
  Requester?: string;
}

export interface B2bBuyGoodsResult {
  OriginatorConversationID: string;
  ConversationID: string;
  ResponseCode: string;
  ResponseDescription: string;
}

// ─── Reversal ──────────────────────────────────────────

export interface ReversalRequest {
  TransactionID: string;
  Amount: number;
  Remarks: string;
  QueueTimeOutURL: string;
  ResultURL: string;
}

export interface ReversalResult {
  OriginatorConversationID: string;
  ConversationID: string;
  ResponseCode: string;
  ResponseDescription: string;
}

// ─── Transaction Status ────────────────────────────────

export interface TransactionStatusRequest {
  TransactionID: string;
  Remarks: string;
  QueueTimeOutURL: string;
  ResultURL: string;
  Occasion?: string;
}

export interface TransactionStatusResult {
  OriginatorConversationID: string;
  ConversationID: string;
  ResponseCode: string;
  ResponseDescription: string;
}

// ─── Account Balance ───────────────────────────────────

export interface AccountBalanceRequest {
  Remarks: string;
  QueueTimeOutURL: string;
  ResultURL: string;
}

export interface AccountBalanceResult {
  OriginatorConversationID: string;
  ConversationID: string;
  ResponseCode: string;
  ResponseDescription: string;
}
