import { ResultSetHeader, RowDataPacket } from "mysql2";
import { pool } from "../../../db.config.js";
import { ChallengeMissionRequest } from "../dtos/mission.dto.js";

// 1. 미션 존재
export const getMission = async (missionId:number):Promise<any|null>=>{
    const [missions]=await pool.query<RowDataPacket[]>(
        `SELECT * FROM mission WHERE  mission_id = ?;`,
        [missionId]
    );

    if(missions.length===0)
        return null;

    return missions[0];
}

// 2. 도전 중인가?
export const getUserMission = async (userId:number, missionId : number) : Promise<any | null> => {
    const [userMissions] = await pool.query<RowDataPacket[]>(
        `SELECT * FROM user_mission WHERE user_id = ? AND mission_id = ?;`,
        [userId,missionId]
    );
    if(userMissions.length===0)
        return null;
    return userMissions[0];
}

// 3. 추가
export const addUserMission = async (
  missionId: number,
  data: ChallengeMissionRequest
): Promise<number> => {
  const [result] = await pool.query<ResultSetHeader>(
    `INSERT INTO user_mission (user_id, mission_id, status)
     VALUES (?, ?, ?);`,
    [data.userId, missionId, "READY"]
  );

  return result.insertId;
};

// 4. 추가된 도전 미션 조회
export const getUserMissionById = async (
  userMissionId: number
): Promise<any | null> => {
  const [userMissions] = await pool.query<RowDataPacket[]>(
    `SELECT * FROM user_mission 
     WHERE user_mission_id = ?;`,
    [userMissionId]
  );

  if (userMissions.length === 0) {
    return null;
  }

  return userMissions[0];
};