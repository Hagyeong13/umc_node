export interface ApiResponse<T> {
  resultType: "SUCCESS";
  error: null;
  success: T;
}
export const success = <T>(success: T): ApiResponse<T> => ({
  resultType: "SUCCESS",
  error: null,
  success,
});