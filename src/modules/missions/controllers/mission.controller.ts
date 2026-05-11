import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import { challengeMission } from "../services/mission.service.js";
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

