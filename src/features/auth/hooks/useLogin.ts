import { useState } from "react";
import type { LoginFormValues } from "../schemas/login.schema";
import loginUser from "../api/login";
import { toast } from "@heroui/react";
import axios from "axios";
import type { LoginRequest } from "../interfaces";

export function useLogin() {
  const [isLoading, setIsLoading] = useState(false);
  const submitForm = async (data: LoginFormValues) => {
    setIsLoading(true);
    try {
      const req: LoginRequest = {
        email: data.email,
        password: data.password,
      };
      const res = await loginUser(req);
      toast.success(res.message);
    } catch (error) {
      let msg = "Something went wrong. Please try again.";
      if (axios.isAxiosError(error)) {
        msg = error.response?.data.message;
      }
      toast.danger(msg);
    } finally {
      setIsLoading(false);
    }
  };
  return { submitForm, isLoading };
}
