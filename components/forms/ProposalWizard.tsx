"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Form, Input, Select } from "antd";
import { useCurrency } from "@/components/layout/CurrencyProvider";
import {
  budgetRangeIds,
  currencyOptions,
  formatMoney,
  getBudgetRangeLabel,
  type CurrencyCode,
} from "@/lib/content/currency";
import { packages } from "@/lib/content/packages";

const { TextArea } = Input;

type ProposalValues = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  packageSlug?: string;
  budgetCurrency?: CurrencyCode;
  budget?: string;
  brief?: string;
  website?: string;
};

export function ProposalWizard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { currency, setCurrency } = useCurrency();
  const packageSlug = searchParams.get("package") ?? "";
  const presetEmail = searchParams.get("email") ?? "";
  const selected = packages.find((item) => item.slug === packageSlug);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form] = Form.useForm<ProposalValues>();
  const budgetCurrency = (Form.useWatch("budgetCurrency", form) ?? currency) as CurrencyCode;

  const budgetOptions = useMemo(
    () =>
      budgetRangeIds.map((id) => ({
        label: getBudgetRangeLabel(id, budgetCurrency),
        value: id,
      })),
    [budgetCurrency],
  );

  async function onFinish(values: ProposalValues) {
    setSubmitting(true);
    setError("");
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...values,
        packageSlug: selected?.slug ?? "",
        company: values.company ?? "",
        budgetLabel: values.budget
          ? getBudgetRangeLabel(
              values.budget as (typeof budgetRangeIds)[number],
              values.budgetCurrency ?? currency,
            )
          : selected
            ? `${selected.name} package`
            : "",
        website: values.website ?? "",
      }),
    });
    setSubmitting(false);
    if (!response.ok) {
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      setError(data?.error ?? "Could not send. Try again.");
      return;
    }
    router.push("/thank-you?from=proposal");
  }

  return (
    <div className="proposal-form form-shell glass-card glass-static text-cream">
      {selected ? (
        <div className="mb-6 rounded-2xl border border-gold/20 bg-gold/8 px-4 py-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
            Requesting
          </p>
          <p className="mt-1 font-display text-2xl text-cream">{selected.name}</p>
          <p className="mt-1 text-sm text-slate">
            {selected.usdPrice
              ? `${formatMoney(selected.usdPrice, "USD")}${selected.period} · USD`
              : "Custom scope"}
            . Just your details and a short brief.
          </p>
        </div>
      ) : (
        <p className="mb-6 text-sm leading-6 text-slate">
          No package is pre-selected. Add a budget and we will recommend a fit.
        </p>
      )}

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        requiredMark="optional"
        initialValues={{
          email: presetEmail,
          budgetCurrency: currency,
        }}
      >
        <div className="grid gap-1 sm:grid-cols-2 sm:gap-x-4">
          <Form.Item name="name" label="Your name" rules={[{ required: true }]}>
            <Input placeholder="Your name" />
          </Form.Item>
          <Form.Item
            name="email"
            label="Work email"
            rules={[{ required: true, type: "email" }]}
          >
            <Input placeholder="you@company.com" />
          </Form.Item>
          <Form.Item name="phone" label="Phone / WhatsApp">
            <Input placeholder="+92…  +44…  +1…" />
          </Form.Item>
          <Form.Item name="company" label="Company">
            <Input placeholder="Optional" />
          </Form.Item>
        </div>

        {!selected ? (
          <div className="grid gap-1 sm:grid-cols-2 sm:gap-x-4">
            <Form.Item
              name="budgetCurrency"
              label="Currency"
              rules={[{ required: true }]}
            >
              <Select
                options={currencyOptions}
                onChange={(value) => setCurrency(value as CurrencyCode)}
              />
            </Form.Item>
            <Form.Item
              name="budget"
              label="Monthly budget"
              rules={[{ required: true, message: "Pick a budget range." }]}
            >
              <Select options={budgetOptions} placeholder="Select a range" />
            </Form.Item>
          </div>
        ) : null}

        <Form.Item
          name="brief"
          label="A short brief"
          rules={[{ required: true, message: "A short brief helps us reply with a real scope." }]}
        >
          <TextArea
            rows={5}
            placeholder="What you sell, the market, and what you want this work to change…"
          />
        </Form.Item>
        <Form.Item name="website" className="absolute -left-[9999px]" aria-hidden>
          <Input tabIndex={-1} autoComplete="off" />
        </Form.Item>
        {error ? <p className="mb-3 text-sm text-red-dark">{error}</p> : null}
        <Button type="primary" htmlType="submit" loading={submitting} block>
          {selected ? `Request ${selected.name}` : "Send proposal request"}
        </Button>
      </Form>
    </div>
  );
}
