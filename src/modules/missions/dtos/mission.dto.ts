export interface ChallengeMissionRequest {
  userId: number;
}

export interface UserMissionRow {
  user_mission_id: number;
  user_id: number;
  mission_id: number;
  status: "READY" | "DONE";
  created_at: string;
  updated_at: string;
}

export const bodyToChallengeMission = (body: ChallengeMissionRequest) => {
  return {
    userId: body.userId,
  };
};

export const responseFromUserMission = (userMission: UserMissionRow) => {
  return {
    userMissionId: userMission.user_mission_id,
    userId: userMission.user_id,
    missionId: userMission.mission_id,
    status: userMission.status,
    createdAt: userMission.created_at,
    updatedAt: userMission.updated_at,
  };
};