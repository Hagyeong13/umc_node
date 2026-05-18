export interface CreateStoreRequest {
  name: string;
  ceoNumber: number;
  category: string;
}

export interface StoreRow {
  store_id: number;
  region_id: number;
  name: string;
  ceo_number: number;
  category: string;
  created_at: string;
  updated_at: string;
}

export interface ReviewListResponse {
  data: {
    reviewId: number;
    userId: number | null;
    storeId: number | null;
    userName: string | null;
    star: number | null;
    content: string | null;
    picture: string | null;
  }[];
  pagination: {
    cursor: number | null;
  };
}

export const bodyToStore = (body: CreateStoreRequest) => {
  return {
    name: body.name,
    ceoNumber: body.ceoNumber,
    category: body.category,
  };
};

export interface StoreResponse {
  storeId: number;
  regionId: number;
  name: string;
  ceoNumber: number;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export const responseFromStore = (store: StoreRow) : StoreResponse => {
  return {
    storeId: store.store_id,
    regionId: store.region_id,
    name: store.name,
    ceoNumber: store.ceo_number,
    category: store.category,
    createdAt: store.created_at,
    updatedAt: store.updated_at,
  };
};

export const responseFromReviews = (reviews: any[]): ReviewListResponse => {
  const data = reviews.map((review) => ({
    reviewId: review.reviewId,
    userId: review.userId,
    storeId: review.storeId,
    userName: review.user?.name ?? null,
    star: review.star,
    content: review.content,
    picture: review.picture,
    createdAt: review.createdAt,
    updatedAt: review.updatedAt,
  }));

  const lastReview = data[data.length - 1];

  return {
    data,
    pagination: {
      cursor: lastReview ? lastReview.reviewId : null,
    },
  };
};