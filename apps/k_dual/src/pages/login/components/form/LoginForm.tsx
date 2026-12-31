import { useLoginMutation } from "@src/api/endpoints/login";
import { Button } from "@src/components/base/Button";
import { Input } from "@src/components/base/Input";
import { stagger } from "@src/utils/stagger";
import { Checkbox } from "@timeless-ui/react";
import { ComponentPropsWithRef } from "react";
import { Controller, useForm } from "react-hook-form";

interface LoginFormProps extends ComponentPropsWithRef<"div"> {
  onLoginSuccess?: () => void;
}

interface LoginFormData {
  userid: string;
  password: string;
  isRememberId: boolean;
}

const FieldError = ({ message }: { message?: string }) =>
  message ? <p className="text-caption-1 animate-rise mt-3 text-state-error">{message}</p> : null;

const LoginForm = ({ onLoginSuccess, ...props }: LoginFormProps) => {
  const { mutateAsync, isPending, isError, error } = useLoginMutation();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: {
      userid: localStorage.getItem("rememberId") || "",
      password: "",
      isRememberId: !!localStorage.getItem("rememberId"),
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    await mutateAsync({
      login_type: "",
      userid: data.userid,
      password: data.password,
      UserType: "USRT001",
    });

    if (data.isRememberId) {
      localStorage.setItem("rememberId", data.userid);
    } else {
      localStorage.removeItem("rememberId");
    }
    onLoginSuccess?.();
  };

  return (
    <div {...props}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="animate-rise" style={stagger(2)}>
          <label htmlFor="userid" className="mb-3 block text-[14px] font-medium text-text-main">
            아이디
          </label>
          <Input
            id="userid"
            inputSize="xl"
            autoComplete="username"
            placeholder="아이디를 입력해주세요"
            invalid={!!errors.userid}
            {...register("userid", { required: "아이디를 입력해주세요." })}
          />
          <FieldError message={errors.userid?.message} />
        </div>

        <div className="animate-rise mt-5" style={stagger(3)}>
          <label htmlFor="password" className="mb-3 block text-[14px] font-medium text-text-main">
            비밀번호
          </label>
          <Input
            id="password"
            type="password"
            inputSize="xl"
            autoComplete="current-password"
            placeholder="비밀번호를 입력해주세요"
            invalid={!!errors.password}
            {...register("password", { required: "비밀번호를 입력해주세요." })}
          />
          <FieldError message={errors.password?.message} />
        </div>

        <div className="animate-rise mt-4" style={stagger(4)}>
          <Controller
            control={control}
            name="isRememberId"
            render={({ field: { value, onChange } }) => (
              <Checkbox.Root checked={value} onCheckedChange={onChange}>
                <Checkbox.Trigger type="button" className="group flex cursor-pointer items-center gap-2">
                  <span className="ease-spring flex h-[22px] w-[22px] items-center justify-center rounded-xs border border-control-line bg-control-white transition-[scale,background-color,border-color] duration-500 group-active:scale-85 group-data-[state=checked]:border-control-main group-data-[state=checked]:bg-control-main">
                    <Checkbox.Icon className="text-icon-white" />
                  </span>
                  <span className="text-[15px] text-text-main">아이디 저장</span>
                </Checkbox.Trigger>
              </Checkbox.Root>
            )}
          />
        </div>

        {isError && (
          <p role="alert" className="text-body-3 animate-pop mt-5 rounded-md bg-red-50 px-4 py-3 text-red-700">
            {error.message}
          </p>
        )}
        <div className="animate-rise mt-7" style={stagger(5)}>
          <Button loading={isPending} type="submit" variant="primary" size="xl" full>
            로그인
          </Button>
        </div>
      </form>
    </div>
  );
};
export default LoginForm;
