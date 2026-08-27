"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Form, Input } from "antd";

const { TextArea } = Input;

type ContactValues = {
  name: string;
  email: string;
  phone?: string;
  message: string;
  website?: string;
};

export function ContactForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function onFinish(values: ContactValues) {
    setSubmitting(true);
    setError("");
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, kind: "contact", topic: "new", website: values.website ?? "" }),
    });
    setSubmitting(false);
    if (!response.ok) {
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      setError(data?.error ?? "Could not send. Try emailing us instead.");
      return;
    }
    router.push("/thank-you?from=contact");
  }

  return (
    <div className="contact-form form-shell glass-card glass-static text-cream">
      <Form layout="vertical" onFinish={onFinish} requiredMark="optional">
        <div className="grid gap-1 sm:grid-cols-2 sm:gap-x-4">
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input placeholder="Your name" />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: "email" }]}>
            <Input placeholder="you@company.com" />
          </Form.Item>
        </div>
        <Form.Item name="phone" label="Phone">
          <Input placeholder="Optional" />
        </Form.Item>
        <Form.Item name="message" label="Message" rules={[{ required: true }]}>
          <TextArea rows={4} placeholder="How can the studio help?" />
        </Form.Item>
        <Form.Item name="website" className="absolute -left-[9999px]" aria-hidden>
          <Input tabIndex={-1} autoComplete="off" />
        </Form.Item>
        {error ? <p className="mb-3 text-sm text-red-dark">{error}</p> : null}
        <Button type="primary" htmlType="submit" loading={submitting} block>
          Send message
        </Button>
      </Form>
    </div>
  );
}
