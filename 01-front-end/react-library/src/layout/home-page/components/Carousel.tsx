import { useEffect, useState } from "react";
import type { BookModel } from "../../../models/BookModel";
import { SpinnerLoading } from "../../../components/SpinnerLoading";
import { bookService } from "../../../services/BookService";
import { Link } from "react-router-dom";

export const Carousel = () => {
  const [books, setBooks] = useState<BookModel[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [httpError, setHttpError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const data = await bookService.getBooks(0, 3);

        setBooks(data.content);
        setIsLoading(false);
      } catch (error: any) {
        setIsLoading(false);
        setHttpError(
          error instanceof Error ? error.message : "An unknown error occurred",
        );
      }
    };
    fetchBooks();
  }, []);

  if (isLoading) {
    return <SpinnerLoading />;
  }
  if (httpError) {
    return <div> {httpError}</div>;
  }

  return (
    <div className="container mt-5" style={{ height: 550 }}>
      <div className="homepage-carousel-title">
        <h3>Find your next "I stayed up too late reading" book.</h3>
      </div>
      <div
        id="carouselExampleAutoplaying"
        className="carousel carousel-dark slide mt-5
                  d-none d-lg-block"
        data-bs-interval="2000"
        data-bs-ride="carousel"
      >
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          ></button>
        </div>
        {/* Desktop */}
        <div className="carousel-inner">
          {books.map((book, index) => (
            <div
              key={book.id}
              className={`carousel-item ${index === 0 ? "active" : ""} `}
            >
              <div className="row d-flex justify-content-center align-items-center">
                <div className="col-xs-6 col-sm-6 col-md-4 col-lg-3 mb-3">
                  <div className="text-center">
                    <img src={book.img} width="151" height="233" alt="book" />
                    <h6 className="mt-2">{book.title}</h6>
                    <p>{book.author}</p>
                    <a className="btn main-color text-white" href="#">
                      Reserve
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleAutoplaying"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleAutoplaying"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>

      {/* Mobile */}
      <div className="d-lg-none mt-3">
        <div className="row d-flex justify-content-center align-items-center">
          {books.length > 0 && (
            <div className="text-center">
              <img src={books[0]?.img} width="151" height="233" alt="book" />
              <h6 className="mt-2">{books[0]?.title}</h6>
              <p>{books[0]?.author}</p>
              <a className="btn main-color text-white" href="#">
                Reserve
              </a>
            </div>
          )}
        </div>
      </div>
      <div className="homepage-carousel-title mt-3">
        <Link className="btn btn-outline-secondary btn-lg" to="/search">
          View More
        </Link>
      </div>
    </div>
  );
};
