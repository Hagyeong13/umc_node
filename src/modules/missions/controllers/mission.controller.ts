import { Request, Controller, Get, Path, Post, Query, Route, SuccessResponse, Tags,Response as TsoaResponse } from "tsoa";
import { challengeMission, listOngoingUserMissions, listStoreMissions } from "../services/mission.service.js";
import { OngoingMissionListResponse, StoreMissionListResponse } from "../dtos/mission.dto.js";
import { ApiResponse, success } from "../../../common/responses/response.js";
import { MissionAlreadyChallengedError, MissionNotFoundError, UserMissionCreateFailedError } from "../../../common/errors/error.js";

// 핸들러 만들기
// 1) missionId 꺼내기
// 2) body를 DTO로 정리해서 service에 넘기기
// 3) 성공 응답 보내기

@Route("")
@Tags("Missions")
export class MissionController extends Controller {
  /**
   * 미션 도전 API
   * @summary 사용자가 특정 미션에 도전합니다.
   */
  @Post("missions/{missionId}/challenge")
  @SuccessResponse(200, "미션 도전 성공")
  @TsoaResponse<UserMissionCreateFailedError>(500,"도전 미션 조회에 실패했습니다.")
  @TsoaResponse<MissionAlreadyChallengedError>(409,"이미 도전 중인 미션입니다.")
  @TsoaResponse<MissionNotFoundError>(404,"존재하지 않는 미션입니다.")
  public async handleCreateMission(
    /** 도전할 미션 ID */
    @Path() missionId: number,
    /** 미션 도전 요청 body */
    @Request() req: Express.Request
  ): Promise<ApiResponse<Awaited<ReturnType<typeof challengeMission>>>> {
    
    const user = req.user as { id: number; email: string };

    const userMission = await challengeMission(
      missionId,
      user.id
    );

    return success(userMission);
  }

  /**
   * 가게 미션 목록 조회 API
   * @summary 특정 가게에 등록된 미션 목록을 cursor 기반으로 조회합니다.
   */
  @Get("stores/{storeId}/missions")
  @SuccessResponse(200, "가게 미션 목록 조회 성공")
  public async handleListStoreMissions(
    /** 미션을 조회할 가게 ID */
    @Path() storeId: number,
    /** 페이지네이션 cursor 값 */
    @Query() cursor?: number
  ): Promise<ApiResponse<StoreMissionListResponse>> {
    const missions = await listStoreMissions(storeId, cursor ?? 0);

    return success(missions);
  }

  /**
   * 진행 중인 미션 목록 조회 API
   * @summary 특정 사용자가 진행 중인 미션 목록을 cursor 기반으로 조회합니다.
   */

  @Get("users/{userId}/missions/ongoing")
  @SuccessResponse(200, "진행 중인 미션 목록 조회 성공")
  public async handleListOngoingUserMissions(
    /** 진행 중인 미션을 조회할 사용자 ID */
    @Request() req: Express.Request,
    /** 페이지네이션 cursor 값 */
    @Query() cursor?: number
  ): Promise<ApiResponse<OngoingMissionListResponse>> {
    const user = req.user as { id: number; email: string };
    const missions = await listOngoingUserMissions(user.id, cursor ?? 0);

    return success(missions);
  }
}