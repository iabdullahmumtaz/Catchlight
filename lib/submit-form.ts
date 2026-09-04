const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export type SiteFormPayload = {
  subject: string;
  name: string;
  email: string;
  message: string;
  extra?: Record<string, string | undefined>;
  honeypot?: string;
};

function publicAccessKey() {
  return process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ?? "";
}

export async function submitSiteForm(payload: SiteFormPayload) {
  if (payload.honeypot?.trim()) {
    return;
  }

  const accessKey = publicAccessKey();
  if (!accessKey) {
    throw new Error("Form key is missing. Add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY and restart the server.");
  }

  const extra: Record<string, string> = {};
  for (const [name, value] of Object.entries(payload.extra ?? {})) {
    const text = value?.trim();
    if (text) extra[name] = text;
  }

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      from_name: "Vireo website",
      subject: payload.subject,
      name: payload.name,
      email: payload.email,
      replyto: payload.email,
      message: payload.message,
      botcheck: false,
      ...extra,
    }),
  });

  const data = (await response.json().catch(() => null)) as
    | { success?: boolean; message?: string }
    | null;

  if (!response.ok || !data?.success) {
    throw new Error(data?.message ?? "Could not send. Try again.");
  }
}
