import { prisma } from "../../../db.config.js"
import { CreateReviewRequest } from "../dtos/review.dto.js";

//1) 리뷰 추가 전 가게 존재 확인
export const getStore = async (storeId:number) : Promise<any|null> => {
    return await prisma.store.findFirst({
        where : {
            storeId,
        }
    })
}

//2) 리뷰 저장
export const addReview = async ( storeId: number, userId: number, data: CreateReviewRequest ): Promise<number> => {
  const created = await prisma.review.create({
    data: {
      userId,
      storeId,
      star: data.star,
      content: data.content,
      picture: data.picture || null,
    },
  });

  return created.reviewId;
};

//3) 리뷰 반환
export const getReview = async (reviewId : number) : Promise<any|null> => {
    return await prisma.review.findFirst({
        where : {
            reviewId,
        }
    })
}  

export const getMyReviews = async (
  userId: number,
  cursor: number
) => {
  return await prisma.review.findMany({
    where: {
      userId,
      reviewId: {
        gt: cursor,
      },
    },
    include: {
      store: true,
    },
    orderBy: {
      reviewId: "asc",
    },
    take: 5,
  });
};