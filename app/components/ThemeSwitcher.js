"use client";

import { Switch } from "antd";
import { useAppContext } from "../context/AppContext";
import { MoonOutlined, SunOutlined } from "@ant-design/icons";

export default function ThemeSwitcher() {
  const { theme, setTheme } = useAppContext();

  const handleChange = (checked) => {
    const newTheme = checked ? "dark" : "light";
    setTheme(newTheme);

    // apply class to html
    document.documentElement.className = newTheme;
  };

  return (
    <Switch
      checked={theme === "dark"}
      onChange={handleChange}
      checkedChildren={<MoonOutlined />}
      unCheckedChildren={<SunOutlined />}
    />
  );
}
