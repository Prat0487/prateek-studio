import { NextResponse } from "next/server";
import { bumpReaction, getReactions } from "@/lib/db";
import { reactionSchema } from "@/lib/validators";

export async function GET() {
  return NextResponse.json({
    ok: true,
    reactions: getReactions(),
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = reactionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid reaction payload." },
        { status: 400 }
      );
    }
    const count = bumpReaction(parsed.data.kind, parsed.data.slug, parsed.data.delta);
    return NextResponse.json({ ok: true, count });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }
}
