import { NextResponse } from "next/server";
import { contactSchema, type PublicInquirySummary } from "@/lib/validators";
import { addInquiry, listInquiries } from "@/lib/db";
import { getServerSession } from "@/lib/auth";

export async function GET() {
  const session = await getServerSession();
  const all = listInquiries();

  if (session) {
    return NextResponse.json({
      ok: true,
      authenticated: true,
      inquiries: all,
      total: all.length,
    });
  }

  // Protect personal contact emails & full messages when signed out
  const sanitized: PublicInquirySummary[] = all.map((inq) => ({
    id: inq.id,
    name: inq.name,
    company: inq.company,
    intent: inq.intent,
    budget: inq.budget,
    timeline: inq.timeline,
    messagePreview:
      inq.message.length > 96 ? `${inq.message.slice(0, 96)}…` : inq.message,
    createdAt: inq.createdAt,
    status: inq.status,
  }));

  return NextResponse.json({
    ok: true,
    authenticated: false,
    inquiries: sanitized,
    total: all.length,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          error: "Validation failed. Please review the highlighted fields.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const saved = addInquiry(parsed.data);

    return NextResponse.json(
      {
        ok: true,
        inquiry: saved,
        message: `Thank you, ${saved.name}. Your inquiry ${saved.id} has been saved.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }
}
