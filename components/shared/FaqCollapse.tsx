"use client";

import { Collapse } from "antd";
import type { FaqItem } from "@/lib/content/faq";

export function FaqCollapse({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq-collapse glass-card overflow-hidden">
      <Collapse
        accordion
        bordered={false}
        items={items.map((item, index) => ({
          key: String(index),
          label: item.q,
          children: <p className="leading-7 text-slate">{item.a}</p>,
        }))}
      />
    </div>
  );
}
