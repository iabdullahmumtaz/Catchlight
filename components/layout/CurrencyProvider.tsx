"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  CURRENCY_STORAGE_KEY,
  DEFAULT_CURRENCY,
  currencies,
  detectCurrency,
  type CurrencyCode,
} from "@/lib/content/currency";

type CurrencyContextValue = {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  symbol: string;
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>(DEFAULT_CURRENCY);

  useEffect(() => {
    setCurrencyState(detectCurrency());
  }, []);

  function setCurrency(code: CurrencyCode) {
    setCurrencyState(code);
    window.localStorage.setItem(CURRENCY_STORAGE_KEY, code);
  }

  const value = useMemo(
    () => ({
      currency,
      setCurrency,
      symbol: currencies[currency].symbol,
    }),
    [currency],
  );

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error("useCurrency must be used inside CurrencyProvider");
  }
  return ctx;
}
