import { useState } from "react";
import type { RegisterFormOutput } from "../schemas/register.schema";
import { registerUser } from "../api/register";
import { toast } from "@heroui/react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import type { RegisterRequest } from "../interfaces";

export function useRegister() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const submitForm = async (data: RegisterFormOutput) => {
    setIsLoading(true);

    try {
      const req: RegisterRequest = {
        name: data.name,
        username: data.username,
        email: data.email,
        dateOfBirth: data.dateOfBirth.toString(),
        password: data.password,
        rePassword: data.rePassword,
        gender: data.gender,
      };
      const res = await registerUser(req);
      toast.success(res.message);
      navigate("/auth/login");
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
