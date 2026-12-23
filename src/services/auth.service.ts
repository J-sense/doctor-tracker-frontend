"use server";

import axios from "axios";
import { deleteCookie } from "@/lib/cookieUtils";
import { httpClient } from "@/lib/axios/httpClient";
import { loginSchema, type LoginInput } from "@/src/zod/auth.validation";
import { setTokenInCookies } from "@/lib/token.utils";
import type { ApiResponse } from "@/src/types/api.types";
import type { AuthUser } from "@/src/types/auth.types";

interface AuthApiError {
  message?: string | null;
}

export interface LogoutActionResult {
  success: boolean;
  message: string;
}

export async function getCurrentUser(): Promise<ApiResponse<AuthUser>> {
  return httpClient<AuthUser>("GET", "/auth/me");
}

export async function logoutAction(): Promise<LogoutActionResult> {
  try {
    const response = await httpClient<null>("POST", "/auth/logout");

    if (!response.success) {
      return {
        success: false,
        message: response.message
          ? `${response.message} Your local session was cleared.`
          : "The server did not confirm logout. Your local session was cleared.",
      };
    }

    return {
      success: true,
      message: response.message ?? "Logged out successfully.",
    };
  } catch (error) {
    if (!axios.isAxiosError<AuthApiError>(error)) {
      throw error;
    }

    const serverMessage = error.response?.data?.message;
    return {
      success: false,
      message: serverMessage
        ? `${serverMessage} Your local session was cleared.`
        : "Could not confirm logout with the server. Your local session was cleared.",
    };
  } finally {
    await deleteCookie("accessToken");
    await deleteCookie("refreshToken");
  }
}

export const loginAction = async (payload: LoginInput) => {
  try {
    const validatedFields = loginSchema.safeParse(payload);

    if (!validatedFields.success) {
      return {
        success: false,
        message: validatedFields.error.issues[0].message,
      };
    }

    const response = await httpClient<any>(
      "POST",
      "/auth/login",
      validatedFields.data,
    );
    const { accessToken, refreshToken } = response?.data;

    await setTokenInCookies("accessToken", accessToken);
    await setTokenInCookies("refreshToken", refreshToken);

    return response;
  } catch (error: any) {
    return {
      success: false,
      message: error?.response?.data.message,
      error: error?.response?.data.errorSources,
    };
  }
};
