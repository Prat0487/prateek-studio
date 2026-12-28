import { NextResponse } from "next/server";
import { addSubscriber, getSubscribers } from "@/lib/db";
import { getServerSession } from "@/lib/auth";
import { newsletterSchema } from "@/lib/validators";

export async function GET() {
  const session = await getServerSession();
  const list = getSubscribers();
  if (!session) {
    return NextResponse.json({ ok: true, count: list.length, subscribers: [] });
  }
  return NextResponse.json({ ok: true, count: list.length, subscribers: list });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid email address." },
        { status: 400 }
      );
    }

    const result = addSubscriber(parsed.data.email);
    return NextResponse.json(
      {
        ok: true,
        alreadySubscribed: result.alreadySubscribed,
        message: result.alreadySubscribed
          ? "You're already subscribed to studio dispatches."
          : "Subscribed! Welcome to monthly engineering notes.",
      },
      { status: result.alreadySubscribed ? 200 : 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }
}
