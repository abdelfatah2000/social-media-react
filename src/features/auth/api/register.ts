import api from "../../../config/axios";
import type { RegisterFormOutput } from "../schemas/register.schema";

export async function registerUser(data: RegisterFormOutput) {
  const res = await api.post("users/signup", data);
  return res.data;
}
