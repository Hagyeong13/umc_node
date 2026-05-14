import dotenv from "dotenv";
import express, { Express, Request, Response } from "express";
import cors from "cors";
import { handleCreateReview, handleListMyReviews } from "./modules/reviews/controllers/review.controller.js";
import { handleCreateMission, handleListOngoingUserMissions, handleListStoreMissions } from "./modules/missions/controllers/mission.controller.js";
import { handleCreateStore, handleListStoreReviews } from "./modules/stores/controllers/store.controller.js";
import { RegisterRoutes } from "./generated/routes.js";

// 1. 환경 변수 설정
dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

// 2. 미들웨어 설정
app.use(cors());            // cors 방식 허용                 
app.use(express.static('public'));    // 정적 파일 접근      
app.use(express.json());              // request의 본문을 json으로 해석할 수 있도록 함(JSON 형태의 요청 body를 파싱하기 위함)     
app.use(express.urlencoded({ extended: false })); // 단순 객체 문자열 형태로 본문 데이터 해석

const router = express.Router();
RegisterRoutes(router); 
app.use("/api/v1", router);

// 3. 기본 라우트
app.listen(port, () => {
  console.log(`[server]: Server is running at <http://localhost>:${port}`);
});

app.post("/api/v1/regions/:regionId/stores", handleCreateStore);
app.post("/api/v1/stores/:storeId/reviews", handleCreateReview);
app.post("/api/v1/missions/:missionId/challenge", handleCreateMission);
app.get("/api/v1/stores/:storeId/reviews", handleListStoreReviews);
app.get("/api/v1/stores/:storeId/missions", handleListStoreMissions);
app.get("/api/v1/users/:userId/missions/ongoing", handleListOngoingUserMissions);
app.get("/api/v1/users/:userId/reviews",handleListMyReviews);

// 4. 서버 시작
app.listen(port, () => {
  console.log(`[server]: Server is running at <http://localhost>:${port}`);
});