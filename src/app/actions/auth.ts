"use server";

import { cookies } from "next/headers";
import type { LoginActionResult, LogoutActionResult } from "@/types/auth";

const SESSION_COOKIE = "session";

export async function loginAction(formData: FormData): Promise<LoginActionResult> {
  const username = formData.get("username")?.toString();
  const password = formData.get("password")?.toString();

  const adminUsername = process.env.ADMIN_USERNAME;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (username === adminUsername && password === adminPassword) {
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, "true", {
      path: "/",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
    return { success: true };
  }

  return { success: false, error: "Invalid username or password." };
}

export async function logoutAction(): Promise<LogoutActionResult> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, "", {
    path: "/",
    httpOnly: true,
    expires: new Date(0),
  });
  return { success: true };
}
