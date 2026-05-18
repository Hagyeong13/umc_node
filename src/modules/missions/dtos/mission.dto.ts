export interface ChallengeMissionRequest {
  userId: number;
}

export interface UserMissionRow {
  /** 사용자 미션 ID */
  userMissionId: number;

  /** 사용자 ID */
  userId: number | null;

  /** 미션 ID */
  missionId: number | null;

  /** 미션 진행 상태 */
  status: "READY" | "DONE" | null;

  /** 생성일 */
  createdAt: Date | null;

  /** 수정일 */
  updatedAt: Date | null;
}

export interface StoreMissionListResponse {
  data: {
    missionId: number;
    storeId: number | null;
    content: string | null;
    point: number | null;
    deadline: Date | null;
  }[];
  pagination: {
    cursor: number | null;
  };
}

export interface OngoingMissionListResponse {
  data: {
    userMissionId: number;
    userId: number | null;
    missionId: number | null;
    storeId: number | null;
    storeName: string | null;
    content: string | null;
    point: number | null;
    deadline: Date | null;
    status: "READY" | "DONE" | null;
  }[];
  pagination: {
    cursor: number | null;
  };
}

export const bodyToChallengeMission = (body: ChallengeMissionRequest) => {
  return {
    userId: body.userId,
  };
};

export const responseFromUserMission = (userMission: UserMissionRow) => {
  return {
    userMissionId: userMission.userMissionId,
    userId: userMission.userId,
    missionId: userMission.missionId,
    status: userMission.status,
    createdAt: userMission.createdAt,
    updatedAt: userMission.updatedAt,
  };
};

export const responseFromStoreMissions = (
  missions: any[]
): StoreMissionListResponse => {
  const data = missions.map((mission) => ({
    missionId: mission.missionId,
    storeId: mission.storeId,
    content: mission.content,
    point: mission.point,
    deadline: mission.deadline,
  }));

  const lastMission = data[data.length - 1];

  return {
    data,
    pagination: {
      cursor: lastMission ? lastMission.missionId : null,
    },
  };
};

export const responseFromOngoingMissions = (
  userMissions: any[]
): OngoingMissionListResponse => {
  const data = userMissions.map((userMission) => ({
    userMissionId: userMission.userMissionId,
    userId: userMission.userId,
    missionId: userMission.missionId,
    storeId: userMission.mission?.storeId ?? null,
    storeName: userMission.mission?.store?.name ?? null,
    content: userMission.mission?.content ?? null,
    point: userMission.mission?.point ?? null,
    deadline: userMission.mission?.deadline ?? null,
    status: userMission.status,
  }));

  const lastUserMission = data[data.length - 1];

  return {
    data,
    pagination: {
      cursor: lastUserMission ? lastUserMission.userMissionId : null,
    },
  };
};