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

export interface ReviewResponse {
  reviewId: number;
  userId: number;
  storeId: number;
  star: number;
  content: string;
  picture: string | null;
  createdAt: string;
  updatedAt: string;
}

export const bodyToReview = (body: CreateReviewRequest) => {
  return {
    userId: body.userId,
    star: body.star,
    content: body.content,
    picture: body.picture || null,
  };
};

export const responseFromReview = (review: ReviewRow) : ReviewResponse => {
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

export interface MyReviewListResponse {
  data: {
    reviewId: number;
    userId: number | null;
    storeId: number | null;
    storeName: string | null;
    star: number | null;
    content: string | null;
    picture: string | null;
    createdAt: Date | null;
  }[];
  pagination: {
    cursor: number | null;
  };
}

export const responseFromMyReviews = (
  reviews: any[]
): MyReviewListResponse => {
  const data = reviews.map((review) => ({
    reviewId: review.reviewId,
    userId: review.userId,
    storeId: review.storeId,
    storeName: review.store?.name ?? null,
    star: review.star,
    content: review.content,
    picture: review.picture,
    createdAt: review.createdAt,
  }));

  const lastReview = data[data.length - 1];

  return {
    data,
    pagination: {
      cursor: lastReview ? lastReview.reviewId : null,
    },
  };
};