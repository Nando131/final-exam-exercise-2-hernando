import { Card, Button } from "antd";
import Link from "next/link";

async function getBook(id) {
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) return null;

  return res.json();
}

export default async function BookDetailPage({ params }) {
    const {id} = await params
  const book = await getBook(id);

  if (!book) {
    return (
      <div style={{ padding: 24 }}>
        <h1>Product not found</h1>
        <Link href="/books">
          <Button>Back</Button>
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <Card
        title={book.title}
        style={{ maxWidth: 700, margin: "0 auto", padding: 16 }}
      >
        <img
          src={book.thumbnail}
          alt={book.title}
          style={{
            width: "100%",
            borderRadius: 8,
            marginBottom: 20,
            border: "1px solid #eee",
          }}
        />

        <p><strong>Description:</strong> {book.description}</p>
        <p><strong>Price:</strong> ${book.price}</p>
        <p><strong>Discount:</strong> {book.discountPercentage}%</p>
        <p><strong>Category:</strong> {book.category}</p>
        <p><strong>Rating:</strong> ⭐ {book.rating}</p>
        <p><strong>Stock:</strong> {book.stock}</p>
        <p><strong>Brand:</strong> {book.brand}</p>

        <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
          <Link href="/books">
            <Button>Back</Button>
          </Link>

          <Link href={`/books/${id}/edit`}>
            <Button type="primary">Edit Book</Button>
          </Link>

          <Button danger>Delete Book</Button>
        </div>
      </Card>
    </div>
  );
}
