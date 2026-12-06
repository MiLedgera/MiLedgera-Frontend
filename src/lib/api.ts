import { env } from "@/config/env";
import type { CheckResult, DecodedAction } from "@/types";

/** Error thrown when the backend responds with a non-2xx status. */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export interface ApiClient {
  postCheck(action: DecodedAction): Promise<CheckResult>;
}

export async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${env.apiBaseUrl}${path}`, {
    ...init,
    headers: { "content-type": "application/json", ...init.headers },
  });
  const body = await res.json().catch(() => null);

  if (!res.ok) {
    throw new ApiError(
      body?.message ?? `Request failed with status ${res.status}`,
      res.status,
    );
  }
  return body as T;
}
