"use client";

import { AntdRegistry } from "@ant-design/nextjs-registry";
import { App as AntdApp, ConfigProvider } from "antd";
import { CurrencyProvider } from "@/components/layout/CurrencyProvider";
import { vireoTheme } from "@/lib/antd-theme";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AntdRegistry>
      <ConfigProvider theme={vireoTheme}>
        <AntdApp>
          <CurrencyProvider>{children}</CurrencyProvider>
        </AntdApp>
      </ConfigProvider>
    </AntdRegistry>
  );
}
