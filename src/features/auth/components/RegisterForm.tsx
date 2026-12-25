import {
  Input,
  TextField,
  FieldError,
  Calendar,
  RadioGroup,
  Radio,
  DateField,
  Button,
  DatePicker,
  Spinner,
} from "@heroui/react";
import { getLocalTimeZone, parseDate, today } from "@internationalized/date";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  registerSchema,
  type RegisterFormInput,
  type RegisterFormOutput,
} from "../schemas/register.schema";
import { useRegister } from "../hooks/useRegister";

export default function RegisterForm() {
  const { submitForm } = useRegister();
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    control,
  } = useForm<RegisterFormInput, unknown, RegisterFormOutput>({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      dateOfBirth: undefined,
      password: "",
      rePassword: "",
      gender: "male",
    },
    mode: "onChange",
    resolver: zodResolver(registerSchema),
  });

  const maxDateOfBirth = today(getLocalTimeZone()).subtract({
    years: 16,
  });

  return (
    <div>
      <h1 className="text-3xl text-slate-950 mb-1 font-bold">
        Create a new account
      </h1>

      <p className="text-slate-500 mb-3">It's quick and easy.</p>

      <form className="space-y-3" onSubmit={handleSubmit(submitForm)}>
        {/* Name */}
        <TextField isInvalid={!!errors.name} className="w-full">
          <Input
            aria-label="Name"
            fullWidth
            placeholder="Full name"
            type="text"
            {...register("name")}
          />
          {errors.name && <FieldError>{errors.name.message}</FieldError>}
        </TextField>

        {/* Username */}
        <TextField isInvalid={!!errors.username} className="w-full">
          <Input
            aria-label="Username"
            fullWidth
            placeholder="Username (optional)"
            type="text"
            {...register("username")}
          />
          {errors.username && (
            <FieldError>{errors.username.message}</FieldError>
          )}
        </TextField>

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

        {/* Date of Birth */}
        <Controller
          name="dateOfBirth"
          control={control}
          render={({ field, fieldState }) => (
            <DatePicker
              className="w-full"
              aria-label="Date of Birth"
              name={field.name}
              value={
                field.value
                  ? parseDate(field.value.toISOString().slice(0, 10))
                  : null
              }
              onChange={(date) => {
                field.onChange(
                  date
                    ? new Date(date.year, date.month - 1, date.day)
                    : undefined,
                );
              }}
              onBlur={field.onBlur}
              isInvalid={fieldState.invalid}
              maxValue={maxDateOfBirth}
            >
              <DateField.Group fullWidth>
                <DateField.Input>
                  {(segment) => <DateField.Segment segment={segment} />}
                </DateField.Input>

                <DateField.Suffix>
                  <DatePicker.Trigger>
                    <DatePicker.TriggerIndicator />
                  </DatePicker.Trigger>
                </DateField.Suffix>
              </DateField.Group>

              <FieldError>{fieldState.error?.message}</FieldError>

              <DatePicker.Popover>
                <Calendar aria-label="Date of Birth">
                  <Calendar.Header>
                    <Calendar.YearPickerTrigger>
                      <Calendar.YearPickerTriggerHeading />
                      <Calendar.YearPickerTriggerIndicator />
                    </Calendar.YearPickerTrigger>

                    <Calendar.NavButton slot="previous" />
                    <Calendar.NavButton slot="next" />
                  </Calendar.Header>

                  <Calendar.Grid>
                    <Calendar.GridHeader>
                      {(day) => (
                        <Calendar.HeaderCell>{day}</Calendar.HeaderCell>
                      )}
                    </Calendar.GridHeader>

                    <Calendar.GridBody>
                      {(date) => <Calendar.Cell date={date} />}
                    </Calendar.GridBody>
                  </Calendar.Grid>

                  <Calendar.YearPickerGrid>
                    <Calendar.YearPickerGridBody>
                      {({ year }) => <Calendar.YearPickerCell year={year} />}
                    </Calendar.YearPickerGridBody>
                  </Calendar.YearPickerGrid>
                </Calendar>
              </DatePicker.Popover>
            </DatePicker>
          )}
        />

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

        {/* Confirm Password */}
        <TextField isInvalid={!!errors.rePassword} className="w-full">
          <Input
            aria-label="Confirm password"
            fullWidth
            placeholder="Confirm Password"
            type="password"
            {...register("rePassword")}
          />
          {errors.rePassword && (
            <FieldError>{errors.rePassword.message}</FieldError>
          )}
        </TextField>

        {/* Gender */}
        <Controller
          name="gender"
          control={control}
          render={({ field, fieldState }) => (
            <RadioGroup
              orientation="horizontal"
              isInvalid={fieldState.invalid}
              value={field.value}
              aria-label="Gender"
              onBlur={field.onBlur}
              onChange={field.onChange}
              name={field.name}
            >
              <Radio value="male">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  Male
                </Radio.Content>
              </Radio>

              <Radio value="female">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  Female
                </Radio.Content>
              </Radio>

              {fieldState.error && (
                <FieldError>{fieldState.error.message}</FieldError>
              )}
            </RadioGroup>
          )}
        />

        <Button
          fullWidth
          className="bg-primary"
          type="submit"
          isDisabled={!isValid || isSubmitting }
          isPending={isSubmitting }
        >
          {isSubmitting  ? (
            <>
              <Spinner color="current" size="sm" />
              Creating New Account
            </>
          ) : (
            "Create New Account"
          )}
        </Button>
      </form>
    </div>
  );
}
