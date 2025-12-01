"use client";

import { useEffect, useState } from "react";
import { Card } from "antd";
import CategoryList from "./CategoryList";

export default function CategoryFetcher() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("https://coursesummit.fgbdev.com/api/categories");
        const data = await res.json();
        setCategories(data.data || []);
      } catch (err) {
        console.log("Fetch error:", err);
        setCategories([]);
      }
    }
    load();
  }, []);

  return (
    <Card style={{ marginBottom: 20 }}>
      <h2>Categories (Client Fetch)</h2>
      <CategoryList categories={categories} />
    </Card>
  );
}
