import { NextResponse } from "next/server";
import { deliverLead } from "@/lib/leads";
import { isEmail, isHoneypot, isNonEmpty } from "@/lib/validators";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  if (isHoneypot(body.website)) {
    return NextResponse.json({ ok: true });
  }

  const name = body.name;
  const email = body.email;
  const company = body.company;
  const phone = body.phone;
  const goals = body.goals;
  const servicesNeeded = body.servicesNeeded;
  const budget = body.budget;
  const timeline = body.timeline;
  const brief = body.brief;
  const packageSlug = typeof body.packageSlug === "string" ? body.packageSlug.trim() : "";

  if (!isNonEmpty(name, 120) || !isEmail(email)) {
    return NextResponse.json({ error: "Name and work email are required." }, { status: 400 });
  }

  if (!isNonEmpty(brief, 4000)) {
    return NextResponse.json({ error: "A short brief is required." }, { status: 400 });
  }

  if (!packageSlug && typeof budget !== "string") {
    return NextResponse.json({ error: "Budget is required for a custom proposal." }, { status: 400 });
  }

  try {
    const lead = await deliverLead("proposal", {
      name: name.trim(),
      email: email.trim(),
      company: typeof company === "string" ? company.trim() : "",
      phone: typeof phone === "string" ? phone.trim() : "",
      websiteUrl: typeof body.websiteUrl === "string" ? body.websiteUrl.trim() : "",
      role: typeof body.role === "string" ? body.role.trim() : "",
      country: typeof body.country === "string" ? body.country.trim() : "",
      goals,
      servicesNeeded,
      budget,
      budgetCurrency: typeof body.budgetCurrency === "string" ? body.budgetCurrency : "PKR",
      budgetLabel: typeof body.budgetLabel === "string" ? body.budgetLabel : "",
      timeline,
      spend: body.spend,
      traffic: body.traffic,
      brief: typeof brief === "string" ? brief.trim() : "",
      packageSlug,
      startDate: body.startDate,
    });

    return NextResponse.json({ ok: true, id: lead.id });
  } catch {
    return NextResponse.json({ error: "Could not send. Try again." }, { status: 502 });
  }
}
