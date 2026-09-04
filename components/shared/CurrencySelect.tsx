"use client";

import { Select } from "antd";
import { useCurrency } from "@/components/layout/CurrencyProvider";
import { currencyOptions, type CurrencyCode } from "@/lib/content/currency";

export function CurrencySelect({ compact = false }: { compact?: boolean }) {
  const { currency, setCurrency } = useCurrency();

  return (
    <Select
      aria-label="Currency"
      className="currency-select"
      value={currency}
      options={currencyOptions}
      onChange={(value) => setCurrency(value as CurrencyCode)}
      popupMatchSelectWidth={false}
      style={{ minWidth: compact ? 108 : 128 }}
    />
  );
}
