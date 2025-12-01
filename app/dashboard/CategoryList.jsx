"use client";

export default function CategoryList({ categories }) {
  return (
    <ul
      style={{
        border: "1px solid #d9d9d9",
        borderRadius: 8,
        padding: 0,
        listStyle: "none",
      }}
    >
      {categories.map((item, index) => (
        <li
          key={index}
          style={{
            padding: "10px 14px",
            borderBottom:
              index !== categories.length - 1
                ? "1px solid #f0f0f0"
                : "none",
          }}
        >
          {item.name}
        </li>
      ))}
    </ul>
  );
}
