import dotenv from "dotenv";
import express, { Express, NextFunction, Request, Response } from "express";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import {
} from "./modules/stores/controllers/store.controller.js";

import { RegisterRoutes } from "./generated/routes.js";
import { AppError } from "./common/errors/app.error.js";

import swaggerUi from "swagger-ui-express";
// ESM 환경에서는 JSON 파일을 가져올 때 아래와 같이 처리합니다.
import path from "path";
import fs from "fs";

import passport from "passport";
import { googleStrategy, jwtStrategy } from "./auth.config.js";
import { prisma } from "./db.config.js";

dotenv.config();
passport.use(googleStrategy);
passport.use(jwtStrategy);

const app: Express = express();
const port = process.env.PORT || 3000;
const swaggerFile = JSON.parse(
  fs.readFileSync(path.resolve("dist/swagger.json"), "utf8")
);

// 미들웨어 설정
app.use(cors());
app.use(morgan("dev"));
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerFile));
app.use(passport.initialize());

const isLogin = passport.authenticate('jwt', { session: false });

app.post("/api/v1/stores/:storeId/reviews", isLogin);
app.post("/api/v1/regions/:regionId/stores", isLogin);
app.post("/api/v1/missions/:missionId/challenge", isLogin);
app.get("/api/v1/users/me/reviews", isLogin);
app.get("/api/v1/users/me/missions/ongoing", isLogin);

// tsoa 라우터 등록
const router = express.Router();
RegisterRoutes(router);
app.use("/api/v1", router);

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

app.get("/mypage", isLogin, (req: Request, res: Response) => {
  const user = req.user as {
    id: number;
    email: string;
    name: string;
  } | undefined;

  if (!user) {
    return res.status(401).json({
      resultType: "FAIL",
      error: {
        errorCode: "UNAUTHORIZED",
        reason: "인증 정보가 없습니다.",
        data: null,
      },
      success: null,
    });
  }

  return res.status(200).json({
    resultType: "SUCCESS",
    error: null,
    success: {
      message: `인증 성공! ${user.name}님의 마이페이지입니다.`,
      user,
    },
  });
});

app.get(
  "/oauth2/login/google",
  passport.authenticate("google", {
    scope: ["email", "profile"],
    session: false,
  })
);

app.get(
  "/oauth2/callback/google",
  passport.authenticate("google", {
    session: false,
    failureRedirect: "/login",
  }),
  (req: Request, res: Response) => {
    const tokens = req.user as {
      accessToken: string;
      refreshToken: string;
    };

    return res.status(200).json({
      resultType: "SUCCESS",
      error: null,
      success: tokens,
    });
  }
);