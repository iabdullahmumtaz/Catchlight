export const currencies = {
  USD: { symbol: "$", label: "USD ($)", flag: "US" },
  EUR: { symbol: "€", label: "EUR (€)", flag: "EU" },
  GBP: { symbol: "£", label: "GBP (£)", flag: "UK" },
  PKR: { symbol: "Rs ", label: "PKR (Rs)", flag: "PK" },
  INR: { symbol: "₹", label: "INR (₹)", flag: "IN" },
  AED: { symbol: "AED ", label: "AED", flag: "AE" },
  CAD: { symbol: "C$", label: "CAD (C$)", flag: "CA" },
  AUD: { symbol: "A$", label: "AUD (A$)", flag: "AU" },
} as const;

export type CurrencyCode = keyof typeof currencies;

/** Approximate USD → local display rates for package cards. */
export const usdRates: Record<CurrencyCode, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.78,
  PKR: 278,
  INR: 83,
  AED: 3.67,
  CAD: 1.37,
  AUD: 1.53,
};

export const budgetRangeIds = [
  "under-5",
  "5-12",
  "12-25",
  "25-plus",
  "not-sure",
] as const;

export type BudgetRangeId = (typeof budgetRangeIds)[number];

const usdBands: Record<Exclude<BudgetRangeId, "not-sure">, [number, number | null]> = {
  "under-5": [0, 5000],
  "5-12": [5000, 12000],
  "12-25": [12000, 25000],
  "25-plus": [25000, null],
};

export function formatMoney(amountUsd: number, currency: CurrencyCode) {
  const converted = amountUsd * usdRates[currency];
  const symbol = currencies[currency].symbol;
  const digits = converted >= 1000 ? 0 : 0;
  const formatted = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: digits,
    minimumFractionDigits: 0,
  }).format(Math.round(converted));
  return `${symbol}${formatted}`;
}

export function getBudgetRangeLabel(id: BudgetRangeId, currency: CurrencyCode): string {
  if (id === "not-sure") return "Not sure yet — need guidance";
  const [min, max] = usdBands[id];
  if (max === null) return `${formatMoney(min, currency)}+ / month`;
  if (min === 0) return `Under ${formatMoney(max, currency)} / month`;
  return `${formatMoney(min, currency)} – ${formatMoney(max, currency)} / month`;
}

export function detectCurrency(): CurrencyCode {
  if (typeof window === "undefined") return "USD";
  const stored = window.localStorage.getItem("catchlight-currency");
  if (stored && stored in currencies) return stored as CurrencyCode;

  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (tz.includes("Karachi") || tz.includes("Islamabad")) return "PKR";
  if (tz.includes("Kolkata") || tz.includes("Calcutta") || tz.includes("Colombo")) return "INR";
  if (tz.includes("Dubai") || tz.includes("Riyadh") || tz.includes("Qatar")) return "AED";
  if (tz.startsWith("Europe/London")) return "GBP";
  if (tz.startsWith("Europe/")) return "EUR";
  if (tz.startsWith("Australia/") || tz.includes("Auckland")) return "AUD";
  if (tz.includes("Toronto") || tz.includes("Vancouver") || tz.includes("Edmonton")) return "CAD";
  return "USD";
}

export const currencyOptions = (Object.entries(currencies) as [CurrencyCode, (typeof currencies)[CurrencyCode]][]).map(
  ([code, meta]) => ({
    label: meta.label,
    value: code,
  }),
);
