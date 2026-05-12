import { ResultSetHeader, RowDataPacket } from "mysql2";
import { prisma } from "../../../db.config.js";
import { CreateStoreRequest } from "../dtos/store.dto.js";

// 1. 지역이 존재하는지 확인
export const getRegion = async (regionId:number) : Promise<any | null> => {
    return await prisma.region.findFirst({
        where : {
            regionId,
        }
    })
};

// 2. 가게 추가
export const addStore = async (regionId : number, data:CreateStoreRequest) => {
    const created = await prisma.store.create({
        data: {
        regionId,
        name: data.name,
        ceoNumber: data.ceoNumber,
        category: data.category,
        },
    });

    return created.storeId;
}

// 3. 추가된 가게 정보 응답
export const getStore = async (storeId: number): Promise<any | null> => {
  return await prisma.store.findFirst({
    where:{
        storeId,
    }
  })
};


export const getAllStoreReviews = async (
  storeId: number,
  cursor: number
) => {
  return await prisma.review.findMany({
    where: {
      storeId,
      reviewId: {
        gt: cursor,
      },
    },
    include: {
      user: true,
    },
    orderBy: {
      reviewId: "asc",
    },
    take: 5,
  });
};