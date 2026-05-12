import { prisma } from "../../../db.config.js";
import { ChallengeMissionRequest } from "../dtos/mission.dto.js";

// 1. 미션 존재
export const getMission = async (missionId:number):Promise<any|null>=>{
    return await prisma.mission.findFirst({
    where: {
      missionId,
    },
  });
}

// 2. 도전 중인가?
export const getUserMission = async (userId:number, missionId : number) : Promise<any | null> => {
  return await prisma.userMission.findFirst({
    where: {
      userId,
      missionId,
    },
  });
}

// 3. 추가
export const addUserMission = async (
  missionId: number,
  data: ChallengeMissionRequest
): Promise<number> => {
  const created = await prisma.userMission.create({
    data: {
      userId: data.userId,
      missionId,
      status: "READY",
    },
  });

  return created.userMissionId;
};

// 4. 추가된 도전 미션 조회
export const getUserMissionById = async (
  userMissionId: number
): Promise<any | null> => {
  return await prisma.userMission.findFirst({
    where: {
      userMissionId,
    },
  });
};

// 특정 가게의 미션 목록 조회
export const getStoreMissions = async (
  storeId: number,
  cursor: number
) => {
  return await prisma.mission.findMany({
    where: {
      storeId,
      missionId: {
        gt: cursor,
      },
    },
    orderBy: {
      missionId: "asc",
    },
    take: 5,
  });
};

// 내가 진행 중인 미션 목록 조회
export const getOngoingUserMissions = async (
  userId: number,
  cursor: number
) => {
  return await prisma.userMission.findMany({
    where: {
      userId,
      status: "READY",
      userMissionId: {
        gt: cursor,
      },
    },
    include: {
      mission: {
        include: {
          store: true,
        },
      },
    },
    orderBy: {
      userMissionId: "asc",
    },
    take: 5,
  });
};