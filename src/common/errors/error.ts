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