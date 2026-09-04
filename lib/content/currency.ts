export const currencies = {
  PKR: { symbol: "PKR ", label: "PKR (Rs)", flag: "PK" },
  USD: { symbol: "$", label: "USD ($)", flag: "US" },
  EUR: { symbol: "€", label: "EUR (€)", flag: "EU" },
  GBP: { symbol: "£", label: "GBP (£)", flag: "UK" },
  INR: { symbol: "₹", label: "INR (₹)", flag: "IN" },
  AED: { symbol: "AED ", label: "AED", flag: "AE" },
  CAD: { symbol: "C$", label: "CAD (C$)", flag: "CA" },
  AUD: { symbol: "A$", label: "AUD (A$)", flag: "AU" },
} as const;

export type CurrencyCode = keyof typeof currencies;

/** Approximate USD → local display rates for package cards. */
export const usdRates: Record<CurrencyCode, number> = {
  PKR: 278,
  USD: 1,
  EUR: 0.92,
  GBP: 0.78,
  INR: 83,
  AED: 3.67,
  CAD: 1.37,
  AUD: 1.53,
};

export const DEFAULT_CURRENCY: CurrencyCode = "PKR";
export const CURRENCY_STORAGE_KEY = "vireo-currency";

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
  const formatted = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(Math.round(converted));
  return `${symbol}${formatted}`;
}

export function getBudgetRangeLabel(id: BudgetRangeId, currency: CurrencyCode): string {
  if (id === "not-sure") return "Not sure yet. Need guidance";
  const [min, max] = usdBands[id];
  if (max === null) return `${formatMoney(min, currency)}+ / month`;
  if (min === 0) return `Under ${formatMoney(max, currency)} / month`;
  return `${formatMoney(min, currency)} - ${formatMoney(max, currency)} / month`;
}

export function detectCurrency(): CurrencyCode {
  if (typeof window === "undefined") return DEFAULT_CURRENCY;
  const stored = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
  if (stored && stored in currencies) return stored as CurrencyCode;
  return DEFAULT_CURRENCY;
}

export const currencyOptions = (Object.entries(currencies) as [CurrencyCode, (typeof currencies)[CurrencyCode]][]).map(
  ([code, meta]) => ({
    label: meta.label,
    value: code,
  }),
);
