"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Form, Input, Select } from "antd";
import { useCurrency } from "@/components/layout/CurrencyProvider";
import { currencies, currencyOptions, type CurrencyCode } from "@/lib/content/currency";
import { submitSiteForm } from "@/lib/submit-form";

const { TextArea } = Input;

type ProposalValues = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  budgetCurrency?: CurrencyCode;
  budget?: string;
  brief?: string;
  website?: string;
};

export function ProposalWizard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { currency, setCurrency } = useCurrency();
  const presetEmail = searchParams.get("email") ?? "";
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form] = Form.useForm<ProposalValues>();
  const budgetCurrency = (Form.useWatch("budgetCurrency", form) ?? currency) as CurrencyCode;
  const symbol = currencies[budgetCurrency]?.symbol ?? "";

  async function onFinish(values: ProposalValues) {
    setSubmitting(true);
    setError("");
    const budget = values.budget?.trim() ?? "";
    const budgetLabel = budget ? `${values.budgetCurrency ?? currency} ${budget} / month` : "";
    try {
      await submitSiteForm({
        subject: "Vireo: new proposal request",
        name: values.name,
        email: values.email,
        message: [
          `Name: ${values.name}`,
          `Email: ${values.email}`,
          values.phone ? `Phone: ${values.phone}` : "",
          values.company ? `Company: ${values.company}` : "",
          budgetLabel ? `Budget: ${budgetLabel}` : "",
          "",
          values.brief ?? "",
        ]
          .filter((line) => line !== "")
          .join("\n"),
        extra: {
          phone: values.phone,
          company: values.company,
          budget: budgetLabel,
          form: "proposal",
        },
        honeypot: values.website,
      });
      router.push("/thank-you?from=proposal");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not send. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="proposal-form form-shell glass-card glass-static text-cream">
      <p className="mb-6 text-sm leading-6 text-slate">
        Add a budget and a short brief. We reply with a scope. Nothing is pre-selected.
      </p>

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
            rules={[{ required: true, message: "Enter a monthly budget." }]}
          >
            <Input placeholder={`${symbol}e.g. 150,000`} />
          </Form.Item>
        </div>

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
          Send proposal request
        </Button>
      </Form>
    </div>
  );
}
