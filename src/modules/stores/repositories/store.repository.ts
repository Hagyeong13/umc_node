import { ResultSetHeader, RowDataPacket } from "mysql2";
import { pool } from "../../../db.config.js";

// 1. 지역이 존재하는지 확인
export const getRegion = async (regionId:number) : Promise<any | null> => {
    const [regions] = await pool.query<RowDataPacket[]>(
        `SELECT * FROM region WHERE region_id = ?`,
        [regionId]
    );

    if(regions.length === 0)
        return null;

    return regions[0];
};

// 2. 가게 추가
// 3. 추가된 가게 정보 응답