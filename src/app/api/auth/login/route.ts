import { NextRequest, NextResponse } from "next/server";

interface LoginRequestBody {
  username?: string;
  password?: string;
}

// <======< POST /api/auth/login - Admin authentication >======>
export async function POST(req: NextRequest) {
  try {
    const body: LoginRequestBody = await req.json();
    const { username, password } = body;

    const adminUsername = process.env.ADMIN_USERNAME;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!username || !password) {
      return NextResponse.json(
        { success: false, message: "Username and password are required." },
        { status: 400 }
      );
    }

    if (username === adminUsername && password === adminPassword) {
      const response = NextResponse.json(
        { success: true, message: "Authentication successful." },
        { status: 200 }
      );

      response.cookies.set("session", "true", {
        path: "/",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      });
      return response;
    }

    return NextResponse.json(
      { success: false, message: "Invalid credentials." },
      { status: 401 }
    );
  } catch (error) {
    console.error("[POST /api/auth/login Error]:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error." },
      { status: 500 }
    );
  }
}
