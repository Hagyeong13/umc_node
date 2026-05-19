import { Request, Body, Controller, Get, Path, Post, Query, Route, SuccessResponse, Tags, Response as TsoaResponse } from "tsoa";
import { createReview, listMyReviews } from "../services/review.service.js";
import { bodyToReview, CreateReviewRequest, MyReviewListResponse, ReviewResponse } from "../dtos/review.dto.js";
import { ApiResponse, success } from "../../../common/responses/response.js";
import { ReviewCreateFailedError, ReviewStoreNotFoundError } from "../../../common/errors/error.js";

// 핸들러 만들기
// 1) storeId 꺼내기
// 2) body를 DTO로 정리해서 service에 넘기기
// 3) 성공 응답 보내기

@Route("")
@Tags("Reviews")
export class ReviewController extends Controller {
  /**
   * 리뷰 생성 API
   * @summary 사용자가 리뷰를 작성합니다.
   */
  @Post("stores/{storeId}/reviews")
  @SuccessResponse(200, "리뷰 작성 성공")
  @TsoaResponse<ReviewCreateFailedError>(500,"리뷰 생성 후 조회 실패했습니다.")
  @TsoaResponse<ReviewStoreNotFoundError>(404,"존재하지 않는 가게입니다.")
  public async handleCreateReview (
    /** 작성할 가게 ID */
    @Path() storeId : number,
    @Request() req: Express.Request,
    /**리뷰 생성 요청 body */
    @Body() body : CreateReviewRequest
  ) : Promise<ApiResponse<ReviewResponse>>{
    const user = req.user as {
      userId: number;
      email: string;
    };

    const review = await createReview(
      storeId,
      user.userId,
      bodyToReview(body)
    );

    return success(review);
  }

  /**
   * 리뷰 목록 조회 API
   * @summary 사용자가 작성한 리뷰를 조회합니다.
   */
  @Get("users/me/reviews")
  @SuccessResponse(200, "내 리뷰 목록 보기 성공")
  public async handleListMyReviews(
    @Request() req: Express.Request,
    @Query() cursor?: number
  ): Promise<ApiResponse<MyReviewListResponse>> {
    const user = req.user as { userId: number; email: string; name: string };

    const reviews = await listMyReviews(user.userId, cursor ?? 0);

    return success(reviews);
  }
}