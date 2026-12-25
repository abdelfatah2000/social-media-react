import api from "../../../config/axios";
import type { RegisterFormOutput } from "../schemas/register.schema";

export async function registerUser(data: RegisterFormOutput) {
  console.log("Base", import.meta.env.API_BASE_URL)
  const res = await api.post("users/signup", data);
  return res.data;
}
