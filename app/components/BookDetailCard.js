import { Card } from "antd";

export default function BookDetailCard({ book }) {
  return (
    <Card style={{ width: "100%" }}>
      <img src={book.thumbnail} width="250" />

      <h2>{book.title}</h2>
      <p>{book.description}</p>

      <p><b>Price:</b> ${book.price}</p>
      <p><b>Discount:</b> {book.discountPercentage}%</p>
      <p><b>Rating:</b> {book.rating}</p>
      <p><b>Stock:</b> {book.stock}</p>
      <p><b>Brand:</b> {book.brand}</p>
      <p><b>Category:</b> {book.category}</p>
    </Card>
  );
}
