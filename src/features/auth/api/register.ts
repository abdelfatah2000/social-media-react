import api from "../../../config/axios";
import type { RegisterRequest, RegisterResponse } from "../interfaces";

export async function registerUser(
  data: RegisterRequest,
): Promise<RegisterResponse> {
  const res = await api.post<RegisterResponse>("users/signup", data);
  return res.data;
}
