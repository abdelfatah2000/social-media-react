import type { User } from "./user.interface";

export interface RegisterRequest {
  name: string;
  username?: string;
  email: string;
  dateOfBirth: string;
  password: string;
  rePassword: string;
  gender: "male" | "female";
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    tokenType: string;
    expiresIn: string;
    user: User;
  };
}
