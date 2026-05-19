import { UserSignUpRequest, UserSignUpResponse } from "../dtos/user.dto.js"; //인터페이스 가져오기 
import {
  upsertUser,
  getUserPreferencesByUserId,
  setPreference,
  deletePreferencesByUserId,
} from "../repositories/user.repository.js";

export const userSignUp = async (
  data: UserSignUpRequest,
): Promise<UserSignUpResponse> => {
  const joinUserId = await upsertUser({
    email: data.email,
    name: data.name,
    gender: data.gender,
    birth: new Date(data.birth),
    address: data.address,
    detailAddress: data.detailAddress,
    phoneNumber: data.phoneNumber,
  });

  await deletePreferencesByUserId(joinUserId);

  for (const preference of data.preferences) {
    await setPreference(joinUserId, preference);
  }

  const preferences = await getUserPreferencesByUserId(joinUserId);

  return {
    userId: joinUserId,
    preferences: preferences
      .map((preference) => preference.foodCategory?.food)
      .filter((food) => food !== undefined)
      .map((food) => String(food)),
  };
};