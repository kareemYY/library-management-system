import { useState } from "react";
import { bookService } from "../services/BookService";

interface ReviewFormProps {
  bookId: string;
  onReviewSubmit: () => void;
  onCancel: () => void;
}

export const ReviewForm: React.FC<ReviewFormProps> = ({
  bookId,
  onReviewSubmit,
  onCancel,
}) => {
  const [rating, setRating] = useState<number>(0);
  const [reviewDescription, setReviewDescription] = useState<string>("");
  const [issubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handelStarClick = (selectedRating: number) => {
    setRating(selectedRating);
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      setError("Please select a rating");
      return;
    }
    setIsSubmitting(true);
    setError(null);
    try {
      await bookService.createReview({
        bookId: parseInt(bookId),
        rating: rating,
        reviewDescription: reviewDescription.trim() || undefined,
      });
      setRating(0);
      setReviewDescription("");
      onReviewSubmit();
    } catch (error) {
      setError("Failed to submit review. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card mb-4">
      <div className="card-header">
        <h5>Leave a Review</h5>
      </div>
      <div className="card-body">
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Rating *</label>
            <div className="d-flex align-items-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  onClick={() => handelStarClick(star)}
                  style={{
                    cursor: "pointer",
                    fontSize: "24px",
                    color: star <= rating ? "#ffc107" : "#e4e5e9",
                    marginRight: "4px",
                  }}
                >
                  ★
                </span>
              ))}
              <span className="ms-2">
                {rating > 0
                  ? `${rating} star${rating !== 1 ? "s" : ""}`
                  : "Click to rate "}
              </span>
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="reviewDescription" className="form-label">
              Review Description (Optional)
            </label>
            <textarea
              id="reviewDescription"
              className="form-control"
              value={reviewDescription}
              onChange={(e) => setReviewDescription(e.target.value)}
              maxLength={1000}
              rows={4}
              disabled={issubmitting}
              placeholder="Share your thoughts about this book..."
            />
            <div className="form-text">
              {reviewDescription.length}/1000 characters
            </div>
          </div>

          <div className="d-flex gap-2">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={issubmitting || rating === 0}
            >
              {issubmitting ? "Submitting..." : "Submit Review"}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
              disabled={issubmitting}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
