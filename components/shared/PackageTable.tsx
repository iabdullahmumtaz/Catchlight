"use client";

import { Table } from "antd";
import { comparisonRows } from "@/lib/content/packages";

export function PackageTable() {
  return (
    <div className="package-table overflow-x-auto rounded-2xl border border-gold/12">
      <Table
        pagination={false}
        rowKey="feature"
        scroll={{ x: 640 }}
        columns={[
          { title: "Deliverable", dataIndex: "feature", width: 180 },
          { title: "Spark", dataIndex: "spark" },
          { title: "Signal", dataIndex: "signal" },
          { title: "Spotlight", dataIndex: "spotlight" },
        ]}
        dataSource={comparisonRows}
      />
    </div>
  );
}
