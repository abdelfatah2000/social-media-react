import api from "../../../config/axios";
import type { LoginFormValues } from "../schemas/login.schema";

export default async function loginUser(data: LoginFormValues) {
  const res = await api.post("users/signin", data);
  return res.data;
}
