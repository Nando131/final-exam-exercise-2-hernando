"use client";

import "./globals.css";
import { Layout, ConfigProvider, theme as antdTheme } from "antd";
import Sidebar from "./components/Sidebar";
import ThemeSwitcher from "./components/ThemeSwitcher";
import AntdProvider from "./providers/AntdProvider";
import { AppProvider, useAppContext } from "./context/AppContext";

const { Header, Content } = Layout;

function MainLayout({ children }) {
  const { theme } = useAppContext();

  return (
    <ConfigProvider
      theme={{
        algorithm:
          theme === "dark"
            ? antdTheme.darkAlgorithm
            : antdTheme.defaultAlgorithm,
      }}
    >
      <Layout style={{ minHeight: "100vh" }}>
        <Sidebar />

        <Layout>
          <Header
            style={{
              background: "transparent",
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <ThemeSwitcher />
          </Header>

          <Content style={{ padding: 20 }}>{children}</Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
}


export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <AppProvider>
          <AntdProvider>
            <MainLayout>
              {children}
            </MainLayout>
          </AntdProvider>
        </AppProvider>
      </body>
    </html>
  );
}
