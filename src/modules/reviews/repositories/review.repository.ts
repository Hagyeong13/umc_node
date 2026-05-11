// 리뷰 달기

import { RowDataPacket } from "mysql2"
import { pool } from "../../../db.config.js"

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
//3) 리뷰 반환