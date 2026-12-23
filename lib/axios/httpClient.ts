"use server";

import axios from "axios";
import { cookies } from "next/headers";

import type { ApiResponse } from "@/src/types/api.types";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface ApiRequestOptions {
  params?: Record<string, unknown>;
  headers?: Record<string, string>;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();

if (!API_BASE_URL) {
  throw new Error(
    "NEXT_PUBLIC_API_BASE_URL is not defined. Configure it in the build environment.",
  );
}

const axiosInstance = async (requestHeaders?: Record<string, string>) => {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore
    .getAll()
    .map((cookie) => `${cookie.name}=${cookie.value}`)
    .join("; ");

  return axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000,
    headers: {
      "Content-Type": "application/json",
      ...requestHeaders,
      Cookie: cookieHeader,
    },
  });
};

export async function httpClient<TData>(
  method: HttpMethod,
  endpoint: string,
  data?: unknown,
  options?: ApiRequestOptions,
): Promise<ApiResponse<TData>> {
  if (!["GET", "POST", "PUT", "PATCH", "DELETE"].includes(method)) {
    throw new Error("Unsupported HTTP method.");
  }
  if (!endpoint.startsWith("/") || endpoint.startsWith("//")) {
    throw new Error("API endpoint must be a relative path.");
  }

  const instance = await axiosInstance(options?.headers);
  const response = await instance.request<ApiResponse<TData>>({
    method,
    url: endpoint,
    data,
    params: options?.params,
  });

  return response.data;
}
