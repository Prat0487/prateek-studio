import { NextResponse } from "next/server";
import { loginSchema } from "@/lib/validators";
import {
  createSessionToken,
  sessionCookieOptions,
  verifyCredentials,
} from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Enter a valid email and password." },
        { status: 400 }
      );
    }

    const { email, password } = parsed.data;
    if (!verifyCredentials(email, password)) {
      return NextResponse.json(
        { ok: false, error: "Invalid administrator credentials." },
        { status: 401 }
      );
    }

    const token = createSessionToken(email);
    const response = NextResponse.json({
      ok: true,
      user: { email: email.trim().toLowerCase(), role: "admin" as const },
    });
    response.cookies.set(sessionCookieOptions().name, token, sessionCookieOptions());
    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }
}
