import type { ThemeConfig } from "antd";

export const catchlightTheme: ThemeConfig = {
  token: {
    colorPrimary: "#2F5BFF",
    colorLink: "#1D44E6",
    colorLinkHover: "#2F5BFF",
    colorInfo: "#2F5BFF",
    colorSuccess: "#16A34A",
    colorWarning: "#F59E0B",
    colorError: "#E11D48",
    colorText: "#101218",
    colorTextSecondary: "#5C6578",
    colorBorder: "rgba(16, 18, 24, 0.12)",
    colorBgContainer: "#FFFFFF",
    colorBgLayout: "#F5F7FC",
    borderRadius: 12,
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
      colorPrimary: "#2F5BFF",
    },
    Table: {
      headerBg: "#EEF1F8",
      headerColor: "#101218",
      colorBgContainer: "#FFFFFF",
      colorText: "#101218",
      borderColor: "rgba(16, 18, 24, 0.08)",
    },
    Collapse: {
      colorText: "#101218",
      colorTextHeading: "#101218",
      colorBorder: "rgba(16, 18, 24, 0.08)",
      contentBg: "#FFFFFF",
      headerBg: "#FFFFFF",
    },
  },
};
