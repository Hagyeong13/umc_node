import { ChallengeMissionRequest, responseFromUserMission } from "../dtos/mission.dto.js";
import { addUserMission, getMission, getUserMission, getUserMissionById } from "../repositories/mission.repository.js";

export const challengeMission = async ( missionId: number, data: ChallengeMissionRequest) => {
  // 1. 미션 존재 여부 확인
  const mission = await getMission(missionId);

  if (mission === null) {
    throw new Error("존재하지 않는 미션입니다.");
  }

  // 2. 이미 도전 중인지 확인
  const userMission = await getUserMission(data.userId,missionId);

  if (userMission !== null) {
    throw new Error("이미 도전 중인 미션입니다.");
  }

  // 3. user_mission 추가
  const userMissionId = await addUserMission(missionId,data);

  // 4. 추가된 user_mission 조회
  const createdUserMission = await getUserMissionById(
    userMissionId
  );

  if (createdUserMission === null) {
    throw new Error("도전 미션 조회에 실패했습니다.");
  }

  // 5. 응답 형태 변환
  return responseFromUserMission(createdUserMission);
};