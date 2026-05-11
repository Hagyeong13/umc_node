export interface CreateReviewRequest {
  userId: number;
  star: number;
  content: string;
  picture?: string | null;
}

export interface ReviewRow {
  review_id: number;
  user_id: number;
  store_id: number;
  star: number;
  content: string;
  picture: string | null;
  created_at: string;
  updated_at: string;
}

export const bodyToReview = (body: CreateReviewRequest) => {
  return {
    userId: body.userId,
    star: body.star,
    content: body.content,
    picture: body.picture || null,
  };
};

export const responseFromReview = (review: ReviewRow) => {
  return {
    reviewId: review.review_id,
    userId: review.user_id,
    storeId: review.store_id,
    star: review.star,
    content: review.content,
    picture: review.picture,
    createdAt: review.created_at,
    updatedAt: review.updated_at,
  };
};