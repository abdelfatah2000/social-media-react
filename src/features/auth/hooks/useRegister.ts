import { useState } from "react";
import type { RegisterFormOutput } from "../schemas/register.schema";
import { registerUser } from "../api/register";
import { toast } from "@heroui/react";
import axios from "axios";

export function useRegister() {
  const [isLoading, setIsLoading] = useState(false);

  const submitForm = async (data: RegisterFormOutput) => {
    setIsLoading(true);

    try {
      const res = await registerUser(data);
      toast.success(res.message);
      return res;
    } catch (error) {
      let msg = "Something went wrong. Please try again.";

      if (axios.isAxiosError(error)) {
        msg = error.response?.data.message;
      }
      toast.danger(msg);
      console.log("Error", error);
    } finally {
      setIsLoading(false);
    }
  };
  return { submitForm, isLoading };
}
