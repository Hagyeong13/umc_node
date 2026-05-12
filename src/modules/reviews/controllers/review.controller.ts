import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import { createReview, listMyReviews } from "../services/review.service.js";
import { bodyToReview, CreateReviewRequest } from "../dtos/review.dto.js";

// 핸들러 만들기
// 1) storeId 꺼내기
// 2) body를 DTO로 정리해서 service에 넘기기
// 3) 성공 응답 보내기

export const handleCreateReview= async (req: Request, res: Response, next: NextFunction ) => {
    try {
    // 1) storeId 꺼내기
    const storeId = Number(req.params.storeId);

    // 2) body를 DTO로 정리해서 service에 넘기기
    const review = await createReview(
      storeId,
      bodyToReview(req.body as CreateReviewRequest)
    );

    // 3) 성공 응답 보내기
    res.status(StatusCodes.OK).json({
      result: review,
    });

  } catch (err) {
    next(err);
  }
}

export const handleListMyReviews = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = parseInt(req.params.userId as string, 10);

    const cursor =
      typeof req.query.cursor === "string"
        ? parseInt(req.query.cursor, 10)
        : 0;

    const reviews = await listMyReviews(userId, cursor);

    res.status(StatusCodes.OK).json(reviews);
  } catch (err) {
    next(err);
  }
};
