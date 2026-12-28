import { publicApi } from "../../../config/axios";
import type { LoginResponse } from "../interfaces";

import type { LoginFormValues } from "../schemas/login.schema";

export default async function loginUser(
  data: LoginFormValues,
): Promise<LoginResponse> {
  const res = await publicApi.post<LoginResponse>("users/signin", data);
  return res.data;
}
