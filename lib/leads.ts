import { promises as fs } from "fs";
import path from "path";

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
