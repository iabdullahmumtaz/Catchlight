const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

function accessKey() {
  return (
    process.env.WEB3FORMS_ACCESS_KEY?.trim() ||
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ||
    ""
  );
}

export function hasWeb3FormsKey() {
  return accessKey().length > 0;
}

function asText(value: unknown) {
  if (typeof value === "string") return value.trim();
  if (value == null) return "";
  return JSON.stringify(value);
}

export async function sendWeb3Form(fields: {
  subject: string;
  name: string;
  email: string;
  message: string;
  extra?: Record<string, unknown>;
}) {
  const key = accessKey();
  if (!key) {
    throw new Error("Web3Forms access key is not set.");
  }

  const extra: Record<string, string> = {};
  for (const [name, value] of Object.entries(fields.extra ?? {})) {
    const text = asText(value);
    if (!text) continue;
    extra[name] = text;
  }

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    },
    body: JSON.stringify({
      access_key: key,
      from_name: "Vireo website",
      subject: fields.subject,
      name: fields.name,
      email: fields.email,
      replyto: fields.email,
      message: fields.message,
      ...extra,
    }),
  });

  const data = (await response.json().catch(() => null)) as
    | { success?: boolean; message?: string }
    | null;

  if (!response.ok || !data?.success) {
    throw new Error(data?.message ?? "Web3Forms rejected the submission.");
  }
}
