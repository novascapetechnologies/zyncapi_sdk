import type { ZyncApiError } from "@zyncapi/types";

export class ZyncAPIError extends Error {
  readonly code: string;
  readonly status: number;
  readonly requestId?: string;

  constructor(
    message: string,
    code: string,
    status: number,
    requestId?: string
  ) {
    super(message);
    this.name = "ZyncAPIError";
    this.code = code;
    this.status = status;
    this.requestId = requestId;
  }

  static fromResponse(
    status: number,
    body: { error?: ZyncApiError; meta?: { requestId?: string } }
  ): ZyncAPIError {
    const code = body.error?.code ?? "UNKNOWN_ERROR";
    const message = body.error?.message ?? `Request failed with status ${status}`;
    const requestId =
      body.meta?.requestId ?? undefined;
    return new ZyncAPIError(message, code, status, requestId);
  }
}
