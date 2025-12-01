"use client";

import { Table, Input, Select } from "antd";
import Link from "next/link";

export default function BookTable({
  books,
  categories,
  search,
  setSearch,
  selectedCategory,
  setSelectedCategory,
}) {
  const filteredBooks = books.filter((b) => {
    const matchesSearch = b.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "" || b.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const columns = [
    { title: "Title", dataIndex: "title" },
    { title: "Brand", dataIndex: "brand" },
    { title: "Category", dataIndex: "category" },
    { title: "Price", dataIndex: "price" },
    {
      title: "Action",
      render: (_, record) => (
        <Link href={`/books/${record.id}`}>View Details</Link>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: "flex", gap: 20, marginBottom: 20 }}>
        <Input
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 250 }}
        />

        <Select
          placeholder="Filter Category"
          allowClear
          style={{ width: 250 }}
          value={selectedCategory || undefined}
          onChange={(value) => setSelectedCategory(value || "")}
          options={categories.map((c) => ({ label: c, value: c }))}
        />
      </div>

      <Table
        rowKey="id"
        dataSource={filteredBooks}
        columns={columns}
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
}
