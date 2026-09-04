import { NextResponse } from "next/server";
import { deliverLead, type LeadKind } from "@/lib/leads";
import { isEmail, isHoneypot, isNonEmpty } from "@/lib/validators";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  if (isHoneypot(body.website)) {
    return NextResponse.json({ ok: true });
  }

  const kind: LeadKind = body.kind === "newsletter" ? "newsletter" : "contact";
  const email = body.email;

  if (!isEmail(email)) {
    return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
  }

  if (kind === "contact") {
    if (!isNonEmpty(body.name, 120) || !isNonEmpty(body.message, 4000)) {
      return NextResponse.json(
        { error: "Name and message are required." },
        { status: 400 },
      );
    }
  }

  try {
    const lead = await deliverLead(kind, {
      name: typeof body.name === "string" ? body.name.trim() : "",
      email: email.trim(),
      phone: typeof body.phone === "string" ? body.phone.trim() : "",
      topic: typeof body.topic === "string" ? body.topic : "",
      message: typeof body.message === "string" ? body.message.trim() : "",
    });

    return NextResponse.json({ ok: true, id: lead.id });
  } catch {
    return NextResponse.json({ error: "Could not send. Try again." }, { status: 502 });
  }
}
