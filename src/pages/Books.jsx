import books from "../data/books.js";
import BookCard from "../components/BookCard";
import Counter from "../components/Counter";

function Books() {
  return (
    <div className="container py-5">
      <h1 className="mb-4 text-center fw-bold">รายการหนังสือทั้งหมด</h1>

      <div className="row justify-content-center mb-5">
        <div className="col-md-4">
          <Counter />
        </div>
      </div>

      <div className="row g-4">
        {books.map((book) => (
          <div className="col-12 col-sm-6 col-lg-4" key={book.id}>
            <BookCard
              title={book.title}
              author={book.author}
              price={book.price}
              cover={book.cover}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Books;
