"use client";

import { useEffect, useState } from "react";
import { Table, Input, Select, Button, Layout, message } from "antd";
import Link from "next/link";

const { Content } = Layout;

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);

  // FETCH DATA
  const fetchData = async () => {
    try {
      setLoading(true);

      const res1 = await fetch("https://dummyjson.com/products");
      const data1 = await res1.json();

      const res2 = await fetch("https://dummyjson.com/products/categories");
      const data2 = await res2.json();

      setBooks(data1.products || []);
      setFiltered(data1.products || []);
      setCategories(data2 || []);
    } catch (err) {
      message.error("Failed fetching books");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // SEARCH + CATEGORY FILTER
  useEffect(() => {
    let temp = books;

    if (search.trim() !== "") {
      temp = temp.filter((b) =>
        b.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (selectedCategory !== "") {
      temp = temp.filter((b) => b.category === selectedCategory);
    }

    setFiltered(temp);
  }, [search, selectedCategory, books]);

  const columns = [
    { title: "Title", dataIndex: "title" },
    { title: "Price", dataIndex: "price", render: (v) => `$${v}` },
    { title: "Brand", dataIndex: "brand" },
    { title: "Category", dataIndex: "category" },
    {
      title: "Action",
      render: (_, row) => (
        <Link href={`/books/${row.id}`}>
          <Button type="primary">View Detail</Button>
        </Link>
      ),
    },
  ];

  return (
    <Content style={{ padding: 24 }}>
      <h1 style={{ fontSize: 28, marginBottom: 20 }}>Books List</h1>

      <div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
        <Input
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 250 }}
        />

        {/* CATEGORY FILTER FIXED */}
        <Select
          placeholder="Filter by category"
          style={{ width: 200 }}
          allowClear
          onChange={(value) => {
            setSelectedCategory(value || "");

            if (!value) {
              setFiltered(books);
              return;
            }

            const filteredBooks = books.filter(
              (book) => book.category === value
            );
            setFiltered(filteredBooks);
          }}
          options={categories.map((cat) => ({
            label: cat.name,
            value: cat.slug,
          }))}
        />

        <Button type="default" onClick={fetchData}>
          Refresh
        </Button>
      </div>

      <Table
        loading={loading}
        dataSource={filtered}
        columns={columns}
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />
    </Content>
  );
}
