import { Body, Controller, Get, Path, Post, Query, Route, Tags } from "tsoa";
import { challengeMission, listOngoingUserMissions, listStoreMissions } from "../services/mission.service.js";
import { bodyToChallengeMission, ChallengeMissionRequest, OngoingMissionListResponse, StoreMissionListResponse } from "../dtos/mission.dto.js";
import { ApiResponse, success } from "../../../common/responses/response.js";

// 핸들러 만들기
// 1) missionId 꺼내기
// 2) body를 DTO로 정리해서 service에 넘기기
// 3) 성공 응답 보내기

@Route("")
@Tags("Missions")
export class MissionController extends Controller {
  @Post("missions/{missionId}/challenge")
  public async handleCreateMission(
    @Path() missionId: number,
    @Body() body: ChallengeMissionRequest
  ): Promise<ApiResponse<Awaited<ReturnType<typeof challengeMission>>>> {
    const userMission = await challengeMission(
      missionId,
      bodyToChallengeMission(body)
    );

    return success(userMission);
  }

  @Get("stores/{storeId}/missions")
  public async handleListStoreMissions(
    @Path() storeId: number,
    @Query() cursor?: number
  ): Promise<ApiResponse<StoreMissionListResponse>> {
    const missions = await listStoreMissions(storeId, cursor ?? 0);

    return success(missions);
  }

  @Get("users/{userId}/missions/ongoing")
  public async handleListOngoingUserMissions(
    @Path() userId: number,
    @Query() cursor?: number
  ): Promise<ApiResponse<OngoingMissionListResponse>> {
    const missions = await listOngoingUserMissions(userId, cursor ?? 0);

    return success(missions);
  }
}