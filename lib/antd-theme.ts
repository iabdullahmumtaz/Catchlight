import type { ThemeConfig } from "antd";

export const vireoTheme: ThemeConfig = {
  token: {
    colorPrimary: "#2B7DE9",
    colorLink: "#1B63C4",
    colorLinkHover: "#2B7DE9",
    colorInfo: "#2B7DE9",
    colorSuccess: "#16A34A",
    colorWarning: "#E24A2B",
    colorError: "#E11D48",
    colorText: "#1C1917",
    colorTextSecondary: "#57534E",
    colorBorder: "rgba(28, 25, 23, 0.12)",
    colorBgContainer: "#FFFFFF",
    colorBgLayout: "#F7F4EE",
    borderRadius: 14,
    fontFamily: "var(--font-body), system-ui, sans-serif",
    controlHeight: 46,
  },
  components: {
    Button: {
      primaryColor: "#FFFFFF",
      fontWeight: 650,
      borderRadius: 999,
    },
    Steps: {
      colorPrimary: "#2B7DE9",
    },
    Table: {
      headerBg: "#F1EEE7",
      headerColor: "#1C1917",
      colorBgContainer: "#FFFFFF",
      colorText: "#1C1917",
      borderColor: "rgba(28, 25, 23, 0.08)",
    },
    Collapse: {
      colorText: "#1C1917",
      colorTextHeading: "#1C1917",
      colorBorder: "rgba(28, 25, 23, 0.08)",
      contentBg: "#FFFFFF",
      headerBg: "#FFFFFF",
    },
    Select: {
      borderRadius: 999,
    },
  },
};
