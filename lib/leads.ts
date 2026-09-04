import { promises as fs } from "fs";
import path from "path";
import { hasWeb3FormsKey, sendWeb3Form } from "@/lib/web3forms";

export type LeadKind = "proposal" | "contact" | "newsletter";

export type Lead = {
  id: string;
  kind: LeadKind;
  createdAt: string;
  payload: Record<string, unknown>;
};

const filePath = path.join(process.cwd(), "data", "leads.json");

export async function saveLead(kind: LeadKind, payload: Record<string, unknown>) {
  const lead: Lead = {
    id: crypto.randomUUID(),
    kind,
    createdAt: new Date().toISOString(),
    payload,
  };

  let existing: Lead[] = [];
  try {
    const raw = await fs.readFile(filePath, "utf8");
    existing = JSON.parse(raw) as Lead[];
    if (!Array.isArray(existing)) existing = [];
  } catch {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
  }

  existing.push(lead);
  await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf8");
  return lead;
}

const subjects: Record<LeadKind, string> = {
  proposal: "Vireo: new proposal request",
  contact: "Vireo: new contact message",
  newsletter: "Vireo: field notes signup",
};

function leadMessage(kind: LeadKind, payload: Record<string, unknown>) {
  const lines = Object.entries(payload)
    .filter(([, value]) => value != null && String(value).trim() !== "")
    .map(([key, value]) => `${key}: ${typeof value === "string" ? value : JSON.stringify(value)}`);
  return [`Kind: ${kind}`, ...lines].join("\n");
}

export async function deliverLead(kind: LeadKind, payload: Record<string, unknown>) {
  const name =
    typeof payload.name === "string" && payload.name.trim()
      ? payload.name.trim()
      : "Website visitor";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";

  if (hasWeb3FormsKey()) {
    try {
      await sendWeb3Form({
        subject: subjects[kind],
        name,
        email,
        message: leadMessage(kind, payload),
        extra: {
          phone: payload.phone,
          company: payload.company,
          budget: payload.budgetLabel || payload.budget,
          brief: payload.brief,
          form: kind,
        },
      });
      return { id: crypto.randomUUID(), kind, createdAt: new Date().toISOString(), payload };
    } catch (error) {
      console.error("Web3Forms delivery failed", error);
    }
  }

  return saveLead(kind, payload);
}
