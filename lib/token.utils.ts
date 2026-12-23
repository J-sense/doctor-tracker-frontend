import "server-only";

import jwt from "jsonwebtoken";
import { setCookie } from "./cookieUtils";

const getTokenSecondsRemaining = (token: string): number => {
  if (!token) return 0;

  const decoded = jwt.decode(token);
  if (
    !decoded ||
    typeof decoded === "string" ||
    typeof decoded.exp !== "number"
  ) {
    return 0;
  }

  const currentTime = Math.floor(Date.now() / 1000);
  return Math.max(decoded.exp - currentTime, 0);
};

export const setTokenInCookies = async (
  name: string,
  token: string,
  fallbackMaxAgeInSeconds = 60 * 60 * 24,
): Promise<void> => {
  const maxAge =
    name === "better-auth.session_token"
      ? fallbackMaxAgeInSeconds
      : getTokenSecondsRemaining(token);

  if (maxAge <= 0) {
    throw new Error("Invalid or expired token");
  }

  await setCookie(name, token, maxAge);
};

export const isTokenExpiringSoon = (
  token: string,
  thresholdInSeconds = 300,
): boolean => {
  const remainingSeconds = getTokenSecondsRemaining(token);

  return remainingSeconds > 0 && remainingSeconds <= thresholdInSeconds;
};

export const isTokenExpired = (token: string): boolean => {
  return getTokenSecondsRemaining(token) === 0;
};
