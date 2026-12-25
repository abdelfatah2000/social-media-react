import { useForm } from "react-hook-form";
import { loginSchema, type LoginFormValues } from "../schemas/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLogin } from "../hooks/useLogin";
import { Button, FieldError, Input, Spinner, TextField } from "@heroui/react";

export default function LoginForm() {
  const { submitForm } = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange",
    resolver: zodResolver(loginSchema),
  });
  return (
    <div>
      <h1 className="text-3xl text-slate-950 mb-1 font-bold">
        Log in to FedEx Posts
      </h1>
      <p className="text-slate-500 mb-3">
        Log in and continue your social journey.
      </p>
      <form className="space-y-3" onSubmit={handleSubmit(submitForm)}>
        {/* Email */}
        <TextField isInvalid={!!errors.email} className="w-full">
          <Input
            aria-label="Email"
            fullWidth
            placeholder="Email address"
            type="email"
            {...register("email")}
          />
          {errors.email && <FieldError>{errors.email.message}</FieldError>}
        </TextField>

        {/* Password */}
        <TextField isInvalid={!!errors.password} className="w-full">
          <Input
            aria-label="Password"
            fullWidth
            placeholder="Password"
            type="password"
            {...register("password")}
          />
          {errors.password && (
            <FieldError>{errors.password.message}</FieldError>
          )}
        </TextField>

        <Button
          fullWidth
          className="bg-primary"
          type="submit"
          isDisabled={!isValid || isSubmitting}
          isPending={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Spinner color="current" size="sm" />
              Please wait
            </>
          ) : (
            "Log In"
          )}
        </Button>
      </form>
    </div>
  );
}
