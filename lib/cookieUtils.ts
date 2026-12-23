"use server";

import { cookies } from "next/headers";

export const setCookie = async (
  name: string,
  value: string,
  maxAgeInSeconds: number,
): Promise<void> => {
  const cookieStore = await cookies();

  cookieStore.set(name, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: maxAgeInSeconds,
  });
};

export const getCookie = async (name: string): Promise<string | undefined> => {
  const cookieStore = await cookies();

  return cookieStore.get(name)?.value;
};

export const deleteCookie = async (name: string): Promise<void> => {
  const cookieStore = await cookies();

  cookieStore.delete(name);
};
