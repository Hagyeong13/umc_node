import { Body, Controller, Get, Path, Post, Query, Route, SuccessResponse, Tags, Response as TsoaResponse } from "tsoa";
import { createStore, listStoreReviews } from "../services/store.service.js";
import { bodyToStore, CreateStoreRequest, ReviewListResponse, StoreResponse } from "../dtos/store.dto.js";
import { ApiResponse, success } from "../../../common/responses/response.js";
import { RegionNotFoundError, StoreCreateFailedError, StoreNotFoundError } from "../../../common/errors/error.js";

// 핸들러 만들기
// 1) regionId 꺼내기
// 2) body를 DTO로 정리해서 service에 넘기기
// 3) 성공 응답 보내기

@Route("")
@Tags("Stores")
export class StoreController extends Controller {
  /**
   * 가게 생성 API
   * @summary 가게를 생성합니다.
   */
  @Post("regions/{regionId}/stores")
  @SuccessResponse(200,"가게 생성 성공")
  @TsoaResponse<RegionNotFoundError>(404,"없는 지역입니다.")
  @TsoaResponse<StoreCreateFailedError>(500,"가게 생성 후 조회에 실패했습니다.")
  public async handleCreateStore(
    /** 가게 삽입 지역 */
    @Path() regionId: number,
    /**가게 생성 요청 body */
    @Body() body: CreateStoreRequest
  ): Promise<ApiResponse<StoreResponse>> {
    const store = await createStore(regionId, bodyToStore(body));

    return success(store);
  }

  /**
   * 가게 리뷰 조회 API
   * @summary 가게의 리뷰를 조회합니다.
   */
  @Get("stores/{storeId}/reviews")
  @SuccessResponse(200,"가게 목록 조회 성공")
  @TsoaResponse<StoreNotFoundError>(404,"없는 가게입니다.")
  public async handleListStoreReviews(
    @Path() storeId: number,
    @Query() cursor?: number
  ): Promise<ApiResponse<ReviewListResponse>> {
    const reviews = await listStoreReviews(storeId, cursor ?? 0);

    return success(reviews);
  }
}