import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import { challengeMission, listOngoingUserMissions, listStoreMissions } from "../services/mission.service.js";
import { bodyToChallengeMission, ChallengeMissionRequest } from "../dtos/mission.dto.js";

// 핸들러 만들기
// 1) missionId 꺼내기
// 2) body를 DTO로 정리해서 service에 넘기기
// 3) 성공 응답 보내기

export const handleCreateMission= async (req: Request, res: Response, next: NextFunction ) => {
    try {
    // 1) missionId 꺼내기
    const missionId = Number(req.params.missionId);

    // 2) body를 DTO로 정리해서 service에 넘기기
    const userMission = await challengeMission(
      missionId,
      bodyToChallengeMission(req.body as ChallengeMissionRequest)
    );

    // 3) 성공 응답 보내기
    res.status(StatusCodes.OK).json({
      result: userMission,
    });

  } catch (err) {
    next(err);
  }
}

// 특정 가게의 미션 목록 조회
export const handleListStoreMissions = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const storeId = parseInt(req.params.storeId as string, 10);

    const cursor =
      typeof req.query.cursor === "string"
        ? parseInt(req.query.cursor, 10)
        : 0;

    const missions = await listStoreMissions(storeId, cursor);

    res.status(StatusCodes.OK).json(missions);
  } catch (err) {
    next(err);
  }
};

// 내가 진행 중인 미션 목록 조회
export const handleListOngoingUserMissions = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = parseInt(req.params.userId as string, 10);

    const cursor =
      typeof req.query.cursor === "string"
        ? parseInt(req.query.cursor, 10)
        : 0;

    const missions = await listOngoingUserMissions(
      userId,
      cursor
    );

    res.status(StatusCodes.OK).json(missions);
  } catch (err) {
    next(err);
  }
};
