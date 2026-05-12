import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import { listStoreReviews } from "../services/store.service.js";


// 핸들러 만들기
// 1) regionId 꺼내기
// 2) body를 DTO로 정리해서 service에 넘기기
// 3) 성공 응답 보내기

/*
import { createStore, listStoreReviews } from "../services/store.service.js";
import { bodyToStore, CreateStoreRequest } from "../dtos/store.dto.js";

export const handleCreateStore= async (req: Request, res: Response, next: NextFunction ) => {
    try {
    // 1) regionId 꺼내기
    const regionId = Number(req.params.regionId);

    // 2) body를 DTO로 정리해서 service에 넘기기
    const store = await createStore(
      regionId,
      bodyToStore(req.body as CreateStoreRequest)
    );

    // 3) 성공 응답 보내기
    res.status(StatusCodes.OK).json({
      result: store,
    });

  } catch (err) {
    next(err);
  }
}
  
 */

export const handleListStoreReviews = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const storeId = parseInt(req.params.storeId as string, 10);

    const cursor =
      typeof req.query.cursor === "string"
        ? parseInt(req.query.cursor, 10)
        : 0;

    const reviews = await listStoreReviews(storeId, cursor);

    res.status(StatusCodes.OK).json(reviews);
  } catch (err) {
    next(err);
  }
};
