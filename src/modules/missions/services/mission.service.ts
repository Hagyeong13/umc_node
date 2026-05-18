import { MissionAlreadyChallengedError, MissionNotFoundError, UserMissionCreateFailedError } from "../../../common/errors/error.js";
import { ChallengeMissionRequest, responseFromOngoingMissions, responseFromStoreMissions, responseFromUserMission } from "../dtos/mission.dto.js";
import { addUserMission, getMission, getOngoingUserMissions, getStoreMissions, getUserMission, getUserMissionById } from "../repositories/mission.repository.js";

export const challengeMission = async ( missionId: number, data: ChallengeMissionRequest) => {
  // 1. 미션 존재 여부 확인
  const mission = await getMission(missionId);

  if (mission === null) {
    throw new MissionNotFoundError({ missionId });
  }

  // 2. 이미 도전 중인지 확인
  const userMission = await getUserMission(data.userId,missionId);

  if (userMission !== null) {
    throw new MissionAlreadyChallengedError({
      userId: data.userId,
      missionId,
    });
  }

  // 3. user_mission 추가
  const userMissionId = await addUserMission(missionId,data);

  // 4. 추가된 user_mission 조회
  const createdUserMission = await getUserMissionById(
    userMissionId
  );

  if (createdUserMission === null) {
    throw new UserMissionCreateFailedError({ userMissionId });
  }

  // 5. 응답 형태 변환
  return responseFromUserMission(createdUserMission);
};

// 특정 가게의 미션 목록 조회
export const listStoreMissions = async ( storeId: number, cursor: number) => {
  const missions = await getStoreMissions(storeId, cursor);

  return responseFromStoreMissions(missions);
};

// 내가 진행 중인 미션 목록 조회
export const listOngoingUserMissions = async ( userId: number, cursor: number) => {
  const userMissions = await getOngoingUserMissions(userId, cursor);

  return responseFromOngoingMissions(userMissions);
};