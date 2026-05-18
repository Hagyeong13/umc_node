// 가게 추가
// 1) 지역 id 받은 거 이미 존재하는지
// 2) 없음 에러 있음 addStore
// 3) 응답으로 추가된 가게 정보 전달

import { CreateStoreRequest, responseFromReviews, responseFromStore, ReviewListResponse } from "../dtos/store.dto.js";
import { addStore, getAllStoreReviews, getRegion, getStore } from "../repositories/store.repository.js";
import { RegionNotFoundError, StoreCreateFailedError, StoreNotFoundError } from "../../../common/errors/error.js";

export const createStore = async (regionId : number, data : CreateStoreRequest) => {
  const region = await getRegion(regionId);

  //2) 없음 에러
  if(region===null) {
    throw new RegionNotFoundError({ regionId });
  }

  //2) 있음 addStore
  const storeId = await addStore(regionId, data);

  //3) 응답으로 추가된 가게 정보 전달
  const store = await getStore(storeId);

  if (store === null) {
    throw new StoreCreateFailedError({ storeId });
  }

  return responseFromStore(store);
};

export const listStoreReviews = async (
  storeId: number,
  cursor: number
): Promise<ReviewListResponse> => {
  const store = await getStore(storeId);

  if (store === null) {
    throw new StoreNotFoundError({ storeId });
  }

  const reviews = await getAllStoreReviews(storeId, cursor);

  return responseFromReviews(reviews);
};