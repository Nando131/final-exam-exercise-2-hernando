"use client";

import { useEffect, useState } from "react";
import { Card, Row, Col, Spin } from "antd";

export default function DashboardPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch categories dari DummyJSON
  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch("https://dummyjson.com/products/categories");
        const data = await res.json();
        setCategories(data);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchCategories();
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ marginBottom: 20 }}>Dashboard</h1>

      <h2 style={{ marginBottom: 10 }}>Categories (Client Fetch)</h2>

      {loading ? (
        <Spin size="large" />
      ) : (
        <Row gutter={[16, 16]}>
            {categories.map((cat) => (
            <Col xs={24} sm={12} md={8} lg={6} key={cat.slug}>
                <Card title={cat.name} style={{ borderRadius: 8 }}>
                    <p>Products under “{cat.name}”</p>
                </Card>
            </Col>
            ))}
        </Row>


      )}
    </div>
  );
}
