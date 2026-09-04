"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Form, Input } from "antd";
import { submitSiteForm } from "@/lib/submit-form";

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
    try {
      await submitSiteForm({
        subject: "Vireo: new contact message",
        name: values.name,
        email: values.email,
        message: values.message,
        extra: {
          phone: values.phone,
          form: "contact",
        },
        honeypot: values.website,
      });
      router.push("/thank-you?from=contact");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not send. Try emailing us instead.");
    } finally {
      setSubmitting(false);
    }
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
