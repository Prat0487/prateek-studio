import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { deleteInquiry, updateInquiry } from "@/lib/db";
import { inquiryUpdateSchema } from "@/lib/validators";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Administrator sign-in required." },
      { status: 401 }
    );
  }

  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = inquiryUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid update payload." },
        { status: 400 }
      );
    }

    const updated = updateInquiry(id, parsed.data);
    if (!updated) {
      return NextResponse.json(
        { ok: false, error: "Inquiry not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, inquiry: updated });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Administrator sign-in required." },
      { status: 401 }
    );
  }

  const { id } = await context.params;
  const removed = deleteInquiry(id);
  if (!removed) {
    return NextResponse.json(
      { ok: false, error: "Inquiry not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true, deletedId: id });
}
