import { Body, Controller, Get, Path, Post, Query, Route, Tags } from "tsoa";
import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import { createReview, listMyReviews } from "../services/review.service.js";
import { bodyToReview, CreateReviewRequest, MyReviewListResponse, ReviewResponse } from "../dtos/review.dto.js";
import { ApiResponse, success } from "../../../common/responses/response.js";

// 핸들러 만들기
// 1) storeId 꺼내기
// 2) body를 DTO로 정리해서 service에 넘기기
// 3) 성공 응답 보내기

@Route("")
@Tags("Reviews")
export class ReviewController extends Controller {
  @Post("stores/{storeId}/reviews")
  public async handleCreateReview (
    @Path() storeId : number,
    @Body() body : CreateReviewRequest
  ) : Promise<ApiResponse<ReviewResponse>>{
    const review = await createReview(
      storeId,
      bodyToReview(body)
    );

    return success(review);
  }

  @Get("users/{userId}/reviews")
  public async handleListMyReviews (
    @Path() userId : number,
    @Query() cursor? : number
  ): Promise<ApiResponse<MyReviewListResponse>> {
    const reviews = await listMyReviews(userId, cursor??0);
    return success(reviews);
  }
}