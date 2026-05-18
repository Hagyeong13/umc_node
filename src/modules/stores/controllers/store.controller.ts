import { Body, Controller, Get, Path, Post, Query, Route, Tags } from "tsoa";
import { createStore, listStoreReviews } from "../services/store.service.js";
import { bodyToStore, CreateStoreRequest, ReviewListResponse, StoreResponse } from "../dtos/store.dto.js";
import { ApiResponse, success } from "../../../common/responses/response.js";

// 핸들러 만들기
// 1) regionId 꺼내기
// 2) body를 DTO로 정리해서 service에 넘기기
// 3) 성공 응답 보내기

@Route("")
@Tags("Stores")
export class StoreController extends Controller {
  @Post("regions/{regionId}/stores")
  public async handleCreateStore(
    @Path() regionId: number,
    @Body() body: CreateStoreRequest
  ): Promise<ApiResponse<StoreResponse>> {
    const store = await createStore(regionId, bodyToStore(body));

    return success(store);
  }

  @Get("stores/{storeId}/reviews")
  public async handleListStoreReviews(
    @Path() storeId: number,
    @Query() cursor?: number
  ): Promise<ApiResponse<ReviewListResponse>> {
    const reviews = await listStoreReviews(storeId, cursor ?? 0);

    return success(reviews);
  }
}