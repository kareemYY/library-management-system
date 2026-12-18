package com.luv2code.spring_boot_library.service;

import com.luv2code.spring_boot_library.entity.Review;
import com.luv2code.spring_boot_library.repository.ReviewRepository;
import com.luv2code.spring_boot_library.requestmodel.ReviewRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;


@Service
public class ReviewServiceImpl implements ReviewService {

    private ReviewRepository reviewRepository;

    public ReviewServiceImpl(ReviewRepository reviewRepository) {
        this.reviewRepository = reviewRepository;
    }


    @Transactional(readOnly = true)
    @Override
    public Page<Review> findByBookId(Long bookId, int pageNo, int pageSize) {

        Pageable pageable = PageRequest.of(pageNo, pageSize);
        return reviewRepository.findByBookId(bookId, pageable);
    }

    @Override
    @Transactional
    public Review createReview(String userEmail, ReviewRequest reviewRequest) throws Exception {
        if (reviewRepository.existsByUserEmailAndBookId(userEmail,reviewRequest.getBookId())){
            throw new Exception("Review already exists for this user");
        }
        Review review= new Review();
        review.setUserEmail(userEmail);
        review.setBookId(reviewRequest.getBookId());
        review.setRating(reviewRequest.getRating());
        review.setReviewDescription(reviewRequest.getReviewDescription());
        review.setDate(new Date());
        return reviewRepository.save(review);
    }

    @Override
    @Transactional(readOnly = true)
    public Double reviewAvg(Long bookId) {
        Double average=reviewRepository.findAverageRatingByBookId(bookId);
        return average!=null ?average:0.0;
    }
}
