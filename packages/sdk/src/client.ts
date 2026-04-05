import type { ZyncApiResponse } from "@zyncapi/types";
import { ZyncAPIError } from "./errors";

export interface ClientConfig {
  apiKey: string;
  baseUrl?: string;
  timeout?: number;
}

const DEFAULT_BASE_URL = "https://api.zyncapi.com";
const DEFAULT_TIMEOUT = 30_000;

export class BaseClient {
  private readonly apiKey: string;
  private readonly baseUrl: string;
  private readonly timeout: number;

  constructor(config: ClientConfig) {
    if (!config.apiKey) {
      throw new Error("apiKey is required");
    }
    this.apiKey = config.apiKey;
    this.baseUrl = (config.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, "");
    this.timeout = config.timeout ?? DEFAULT_TIMEOUT;
  }

  async get<T>(path: string, query?: Record<string, string>): Promise<ZyncApiResponse<T>> {
    return this.request<T>("GET", path, undefined, query);
  }

  async post<T>(path: string, body?: unknown): Promise<ZyncApiResponse<T>> {
    return this.request<T>("POST", path, body);
  }

  async put<T>(path: string, body?: unknown): Promise<ZyncApiResponse<T>> {
    return this.request<T>("PUT", path, body);
  }

  async delete<T>(path: string, body?: unknown): Promise<ZyncApiResponse<T>> {
    return this.request<T>("DELETE", path, body);
  }

  private async request<T>(
    method: string,
    path: string,
    body?: unknown,
    query?: Record<string, string>
  ): Promise<ZyncApiResponse<T>> {
    let url = `${this.baseUrl}${path}`;

    if (query) {
      const params = new URLSearchParams();
      for (const [key, value] of Object.entries(query)) {
        if (value !== undefined && value !== null) {
          params.set(key, value);
        }
      }
      const qs = params.toString();
      if (qs) url += `?${qs}`;
    }

    const headers: Record<string, string> = {
      Authorization: `Bearer ${this.apiKey}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    };

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      });

      const json = await response.json();

      if (!response.ok) {
        throw ZyncAPIError.fromResponse(response.status, json);
      }

      return json as ZyncApiResponse<T>;
    } catch (error) {
      if (error instanceof ZyncAPIError) throw error;

      if (error instanceof DOMException && error.name === "AbortError") {
        throw new ZyncAPIError(
          `Request timed out after ${this.timeout}ms`,
          "TIMEOUT",
          0
        );
      }

      throw new ZyncAPIError(
        error instanceof Error ? error.message : "Unknown network error",
        "NETWORK_ERROR",
        0
      );
    } finally {
      clearTimeout(timer);
    }
  }
}
