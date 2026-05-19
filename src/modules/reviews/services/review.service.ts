import { ReviewCreateFailedError, ReviewStoreNotFoundError } from "../../../common/errors/error.js";
import { CreateReviewRequest, MyReviewListResponse, responseFromMyReviews, responseFromReview } from "../dtos/review.dto.js";
import { addReview, getMyReviews, getReview, getStore } from "../repositories/review.repository.js";

export const createReview = async (storeId:number, userId: number,data:CreateReviewRequest) => {
    
    //리뷰 가게 있는지 확인
    const store = await getStore(storeId);
    if (store === null) {
      throw new ReviewStoreNotFoundError({ storeId });
    }

    //리뷰 추가
    const reviewId = await addReview(storeId, userId, data);
    
    //추가한 거 조회
    const review = await getReview(reviewId);
    if (review === null) {
      throw new ReviewCreateFailedError({ reviewId });
    }

    return responseFromReview(review);
}

export const listMyReviews = async (
  userId: number,
  cursor: number
): Promise<MyReviewListResponse> => {
  const reviews = await getMyReviews(userId, cursor);

  return responseFromMyReviews(reviews);
};