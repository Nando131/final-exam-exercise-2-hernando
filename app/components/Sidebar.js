"use client";

import Link from "next/link";
import { useAppContext } from "../context/AppContext";
import dynamic from "next/dynamic";
import { BookOutlined, DashboardOutlined } from "@ant-design/icons";

// 🔥 AntD components wajib dynamic import + ssr: false
const Sider = dynamic(() => import("antd/es/layout/Sider"), { ssr: false });
const Menu = dynamic(() => import("antd/es/menu"), { ssr: false });
const Switch = dynamic(() => import("antd/es/switch"), { ssr: false });

export default function Sidebar() {
  const { theme, setTheme } = useAppContext();

  return (
    <Sider width={200} theme={theme === "dark" ? "dark" : "light"}>
      <Menu
        mode="inline"
        defaultSelectedKeys={["books"]}
        style={{ height: "100%", borderRight: 0 }}
        items={[
          {
            key: "books",
            icon: <BookOutlined />,
            label: <Link href="/books">Books</Link>,
          },
          {
            key: "dashboard",
            icon: <DashboardOutlined />,
            label: <Link href="/dashboard">Dashboard</Link>,
          },
        ]}
      />

      <div style={{ padding: 20 }}>
        <span style={{ color: theme === "dark" ? "#fff" : "#000" }}>
          Theme:
        </span>

        <Switch
          checked={theme === "dark"}
          onChange={() =>
            setTheme(theme === "dark" ? "light" : "dark")
          }
          style={{ marginLeft: 10 }}
        />
      </div>
    </Sider>
  );
}
