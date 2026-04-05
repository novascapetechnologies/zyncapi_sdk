// ─── Core Response Wrapper ─────────────────────────────
// Every ZyncAPI endpoint returns this shape

export interface ZyncApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: ZyncApiError;
  meta?: ZyncApiMeta;
}

export interface ZyncApiError {
  code: string;
  message: string;
}

export interface ZyncApiMeta {
  requestId: string;
  environment: "sandbox" | "production";
  responseTimeMs: number;
  [key: string]: unknown;
}

// ─── Error Codes ───────────────────────────────────────

export type ZyncErrorCode =
  | "VALIDATION_ERROR"
  | "AUTHENTICATION_ERROR"
  | "INSUFFICIENT_SCOPE"
  | "RATE_LIMITED"
  | "USAGE_LIMIT_EXCEEDED"
  | "INTEGRATION_NOT_ENABLED"
  | "INTEGRATION_NOT_FOUND"
  | "CREDENTIAL_ERROR"
  | "UPSTREAM_ERROR"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "METHOD_NOT_ALLOWED";

// ─── Pagination ────────────────────────────────────────

export interface PaginationParams {
  page?: number;
  limit?: number;
}
