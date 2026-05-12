import { ResultSetHeader, RowDataPacket } from "mysql2";
import { prisma } from "../../../db.config.js";
import { CreateStoreRequest } from "../dtos/store.dto.js";

/*

// 1. 지역이 존재하는지 확인
export const getRegion = async (regionId:number) : Promise<any | null> => {
    const [regions] = await pool.query<RowDataPacket[]>(
        `SELECT * FROM region WHERE region_id = ?;`,
        [regionId]
    );

    if(regions.length === 0)
        return null;

    return regions[0];
};

// 2. 가게 추가
export const addStore = async (regionId : number, data:CreateStoreRequest) => {
    const [stores] = await pool.query<ResultSetHeader>(
        `INSERT INTO store (region_id, name, ceo_number, category) VALUES (?,?,?,?);`,
        [regionId, data.name, data.ceoNumber, data.category]
    );

    return stores.insertId;
}

// 3. 추가된 가게 정보 응답
export const getStore = async (storeId: number): Promise<any | null> => {
  const [stores] = await pool.query<RowDataPacket[]>(
    `SELECT * FROM store WHERE store_id = ?;`,
    [storeId]
  );

  if (stores.length === 0) {
    return null;
  }

  return stores[0];
};

 */

export const getAllStoreReviews = async (
  storeId: number,
  cursor: number
) => {
  return await prisma.review.findMany({
    where: {
      storeId,
      reviewId: {
        gt: cursor,
      },
    },
    include: {
      user: true,
    },
    orderBy: {
      reviewId: "asc",
    },
    take: 5,
  });
};