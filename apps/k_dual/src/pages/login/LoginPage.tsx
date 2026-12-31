import { Button } from "@src/components/base/Button";
import { setMockMode } from "@src/config/mock";
import { stagger } from "@src/utils/stagger";
import { Tooltip, useQueryString } from "@timeless-ui/react";
import { useNavigate } from "react-router";
import LoginForm from "./components/form/LoginForm";

const LoginPage = () => {
  const navigate = useNavigate();
  const { getQueryParam } = useQueryString();

  const onLoginSuccess = () => {
    const redirect = decodeURIComponent(getQueryParam("redirect") || "/");
    navigate(redirect as string, { replace: true, viewTransition: true });
  };

  return (
    // 모바일은 흰 화면을 통째로 쓰고, PC는 회색 배경 위에 카드로 띄워요.
    <div className="flex min-h-dvh w-full justify-center bg-bg-white md:items-center md:bg-bg-light md:p-8">
      <title>로그인 - K-dual</title>
      <div className="md:shadow-icon-card relative w-full max-w-[420px] overflow-hidden bg-bg-white px-5 pt-16 pb-10 md:rounded-2xl md:p-10">
        <span aria-hidden className="animate-float absolute -top-24 -right-20 h-56 w-56 rounded-full bg-brand-subtle blur-30" />
        <div className="relative">
          <div className="animate-pop flex h-12 w-12 items-center justify-center rounded-lg bg-brand-main text-[24px] font-semibold text-text-white">K</div>
          <h1 className="animate-rise mt-6 text-[24px] leading-[1.4] font-semibold break-keep text-text-main" style={stagger(1)}>
            K-Dual 학습일지를
            <br />
            더 편하게 써보세요
          </h1>
          <LoginForm onLoginSuccess={onLoginSuccess} className="mt-8" />
          <Tooltip.Root>
            <div className="animate-rise mt-4 flex justify-center" style={stagger(6)}>
              <Tooltip.Trigger asChild>
                <Button
                  variant="text"
                  className="underline underline-offset-4"
                  onClick={() => {
                    setMockMode(true);
                    onLoginSuccess();
                    window.location.reload();
                  }}
                >
                  로그인 없이 체험해보기
                </Button>
              </Tooltip.Trigger>
            </div>
            <Tooltip.Portal>
              <Tooltip.View className="z-[60]">
                <Tooltip.Content>
                  <div className="shadow-13 max-w-[260px] rounded-md bg-bg-black px-3 py-2">
                    <p className="text-[13px] leading-[1.45] font-medium break-keep text-text-white">
                      미리 준비한 데이터로 둘러볼 수 있어요. 저장 같은 일부 기능은 쓸 수 없어요.
                    </p>
                  </div>
                </Tooltip.Content>
              </Tooltip.View>
            </Tooltip.Portal>
          </Tooltip.Root>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
