function BookCard({ title, author, price, cover }) {
  return (
    <div className="card h-100 shadow-sm book-card">
      <img
        src={cover}
        className="card-img-top book-cover"
        alt={`ปกหนังสือ ${title}`}
        loading="lazy"
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{title}</h5>
        <p className="card-text text-muted mb-1">โดย {author}</p>
        <p className="card-text fw-bold text-primary mt-auto">
          {price.toLocaleString("th-TH")} บาท
        </p>
      </div>
    </div>
  );
}

export default BookCard;
