// 가게 추가
// 1) 지역 id 받은 거 이미 존재하는지
// 2) 없음 에러 있음 addStore
// 3) 응답으로 추가된 가게 정보 전달

import { CreateStoreRequest, responseFromReviews, responseFromStore, ReviewListResponse } from "../dtos/store.dto.js";
import { getAllStoreReviews } from "../repositories/store.repository.js";
/*
import { addStore, getAllStoreReviews, getRegion, getStore } from "../repositories/store.repository.js";

export const createStore = async (regionId : number, data : CreateStoreRequest) => {
    //1) 지역 id 받은 거 이미 존재하는지
    const region = await getRegion(regionId);

    //2) 없음 에러
    if(region===null) {
        throw new Error("없는 지역");
    }

    //2) 있음 addStore
    const storeId = await addStore(regionId, data);

    //3) 응답으로 추가된 가게 정보 전달
    const store = await getStore(storeId);

    if (store === null) {
        throw new Error("가게 생성 후 조회에 실패했습니다.");
    }

    return responseFromStore(store);
};

 */
export const listStoreReviews = async (
  storeId: number,
  cursor: number
): Promise<ReviewListResponse> => {
  const reviews = await getAllStoreReviews(storeId, cursor);

  return responseFromReviews(reviews);
};