import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import { createReview } from "../services/review.service.js";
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
