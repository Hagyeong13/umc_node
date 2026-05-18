import dotenv from "dotenv";
import express, { Express, NextFunction, Request, Response } from "express";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import {
  handleCreateReview,
  handleListMyReviews,
} from "./modules/reviews/controllers/review.controller.js";

import {
  handleCreateMission,
  handleListOngoingUserMissions,
  handleListStoreMissions,
} from "./modules/missions/controllers/mission.controller.js";

import {
  handleCreateStore,
  handleListStoreReviews,
} from "./modules/stores/controllers/store.controller.js";

import { RegisterRoutes } from "./generated/routes.js";
import { AppError } from "./common/errors/app.error.js";

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

// 미들웨어 설정
app.use(cors());
app.use(morgan("dev"));
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// tsoa 라우터 등록
const router = express.Router();
RegisterRoutes(router);
app.use("/api/v1", router);

// 직접 작성한 라우터 등록
app.post("/api/v1/regions/:regionId/stores", handleCreateStore);
app.post("/api/v1/stores/:storeId/reviews", handleCreateReview);
app.post("/api/v1/missions/:missionId/challenge", handleCreateMission);

app.get("/api/v1/stores/:storeId/reviews", handleListStoreReviews);
app.get("/api/v1/stores/:storeId/missions", handleListStoreMissions);
app.get("/api/v1/users/:userId/missions/ongoing", handleListOngoingUserMissions);
app.get("/api/v1/users/:userId/reviews", handleListMyReviews);

// 전역 에러 핸들러
app.use((err: AppError, req: Request, res: Response, next: NextFunction) => {
  if (res.headersSent) {
    return next(err);
  }

  return res.status(err.statusCode || 500).json({
    resultType: "FAIL",
    error: {
      errorCode: err.errorCode || "UNKNOWN",
      reason: err.message || "알 수 없는 오류가 발생했습니다.",
      data: err.data ?? null,
    },
    success: null,
  });
});

// 서버 시작
app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});