// 리뷰 달기

import { ResultSetHeader, RowDataPacket } from "mysql2"
import { pool } from "../../../db.config.js"
import { CreateReviewRequest } from "../dtos/review.dto.js";

//1) 리뷰 추가 전 가게 존재 확인
export const getStore = async (storeId:number) : Promise<any|null> => {
    const [stores] = await pool.query<RowDataPacket[]>(
        `SELECT * FROM store WHERE store_id = ?;`,
        [storeId]
    );

    if(stores.length===0)
        return null;

    return stores[0];
}

//2) 리뷰 저장
export const addReview = async ( storeId: number, data: CreateReviewRequest ): Promise<number> => {
  const [result] = await pool.query<ResultSetHeader>(
    `INSERT INTO review (user_id, store_id, star, content, picture)
     VALUES (?, ?, ?, ?, ?);`,
    [data.userId, storeId, data.star, data.content, data.picture || null]
  );

  return result.insertId;
};

//3) 리뷰 반환
export const getReview = async (reviewId : number) : Promise<any|null> => {
    const [reviews] = await pool.query<RowDataPacket[]>(
        `SELECT * FROM review WHERE review_id = ?;`,
        [reviewId]
    );

    if(reviews.length===0)
        return null;

    return reviews[0];
}  