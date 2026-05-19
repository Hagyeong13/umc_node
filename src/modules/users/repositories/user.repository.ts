import { prisma } from "../../../db.config.js";

// 1. User 데이터 삽입
// User 데이터 삽입
export const upsertUser = async (data: any) => {
  const user = await prisma.user.findFirst({
    where: { email: data.email },
  });

  if (user) {
    const updated = await prisma.user.update({
      where: { userId: user.userId },
      data: {
        name: data.name,
        gender: data.gender,
        birth: data.birth,
        address: data.address,
        detailAddress: data.detailAddress,
        phoneNumber: data.phoneNumber,
      },
    });

    return updated.userId;
  }

  const created = await prisma.user.create({
    data: {
      email: data.email,
      name: data.name,
      gender: data.gender,
      birth: data.birth,
      address: data.address,
      detailAddress: data.detailAddress,
      phoneNumber: data.phoneNumber,
    },
  });

  return created.userId;
};

export const getUser = async (userId: number) => {
  return await prisma.user.findFirstOrThrow({ where: { userId: userId } });
};

// 음식 선호 카테고리 매핑
export const setPreference = async (userId: number, foodCategoryId: number) => {
  await prisma.preferFoodCategory.create({
    data: {
      userId: userId,
      foodCategoryId: foodCategoryId,
    },
  });
};

// 사용자 선호 카테고리 반환 (JOIN)
export const getUserPreferencesByUserId = async (userId: number) => {
  return await prisma.preferFoodCategory.findMany({
    where: { userId: userId },
    include: {
      foodCategory: true,
    },
    orderBy: { foodCategoryId: "asc" },
  });
};

export const deletePreferencesByUserId = async (userId: number) => {
  await prisma.preferFoodCategory.deleteMany({
    where: { userId },
  });
};