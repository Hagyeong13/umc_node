import { AppError } from "./app.error.js";

export class DuplicateUserEmailError extends AppError {
  constructor(message: string, data?: unknown) {
    super({
      errorCode: "U001",
      statusCode: 409,
      message,
      data,
    });
  }
}

export class RegionNotFoundError extends AppError {
  constructor(data?: unknown) {
    super({
      errorCode: "R001",
      statusCode: 404,
      message: "없는 지역입니다.",
      data,
    });
  }
}

export class StoreNotFoundError extends AppError {
  constructor(data?: unknown) {
    super({
      errorCode: "S001",
      statusCode: 404,
      message: "없는 가게입니다.",
      data,
    });
  }
}

export class StoreCreateFailedError extends AppError {
  constructor(data?: unknown) {
    super({
      errorCode: "S002",
      statusCode: 500,
      message: "가게 생성 후 조회에 실패했습니다.",
      data,
    });
  }
}

export class MissionNotFoundError extends AppError {
  constructor(data?: unknown) {
    super({
      errorCode: "M001",
      statusCode: 404,
      message: "존재하지 않는 미션입니다.",
      data,
    });
  }
}

export class MissionAlreadyChallengedError extends AppError {
  constructor(data?: unknown) {
    super({
      errorCode: "M002",
      statusCode: 409,
      message: "이미 도전 중인 미션입니다.",
      data,
    });
  }
}

export class UserMissionCreateFailedError extends AppError {
  constructor(data?: unknown) {
    super({
      errorCode: "M003",
      statusCode: 500,
      message: "도전 미션 조회에 실패했습니다.",
      data,
    });
  }
}

export class ReviewStoreNotFoundError extends AppError {
  constructor(data?: unknown) {
    super({
      errorCode: "RV001",
      statusCode: 404,
      message: "존재하지 않는 가게입니다.",
      data,
    });
  }
}

export class ReviewCreateFailedError extends AppError {
  constructor(data?: unknown) {
    super({
      errorCode: "RV002",
      statusCode: 500,
      message: "리뷰 생성 후 조회 실패했습니다.",
      data,
    });
  }
}