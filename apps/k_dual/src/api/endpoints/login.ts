import { makeMutationApi } from "@src/hooks/useApiHook";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../axios";
import { QUERY_KEY } from "../_queryKey";
import { getMockMode, mockClear, setMockMode } from "@src/config/mock";
import { AxiosRequestConfig } from "axios";
import { HomeSchema } from "../schema/home/home";
import { useAuthStore } from "@src/store/useAuthStore";
import { useToastStore } from "@src/store/useToastStore";

interface LoginPayload {
  login_type: string;
  userid: string;
  password: string;
  UserType: string;
}

const login = (payload: string) =>
  api.post("/Account/LogOnProcess", payload, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });
export const useLoginMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: LoginPayload) => {
      try {
        const params = new URLSearchParams(payload as any).toString();
        const response = await login(params);
        const request: XMLHttpRequest = response.request;
        const { responseURL } = request;
        if (responseURL.includes("ErrorMessage")) {
          throw new Error("로그인에 실패했습니다. 아이디와 비밀번호를 다시 확인해주세요.");
        }
        return true;
      } catch (error) {
        console.log(error);
        throw error;
      }
    },
    onSuccess: () => {
      // 홈 재조회를 기다리지 않고 로그인 상태를 먼저 반영해요. RouteGuard가 스토어를 바로 읽어서 스토어도 함께 갱신해요.
      queryClient.setQueryData<HomeSchema>([QUERY_KEY.HOME], (old) => (old ? { ...old, isLogin: true } : old));
      useAuthStore.getState().setIsLogin(true);
      void queryClient.invalidateQueries({ queryKey: [QUERY_KEY.HOME] });
      void queryClient.invalidateQueries({ queryKey: [QUERY_KEY.MY_INFO] });
    },
  });
};

const logout = () => api.get("/Account/LogOff");
// 로그인한 사용자에게 묶인 쿼리예요. 로그아웃하면 캐시에서 지워요.
const USER_SCOPED_QUERY_KEYS = [
  QUERY_KEY.MY_INFO,
  QUERY_KEY.MY_COURSE_LIST,
  QUERY_KEY.LMS_MAIN,
  QUERY_KEY.LMS_PROGRESS,
  QUERY_KEY.LMS_LEARNING_DETAIL,
];
export const useLogoutMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      await logout();
      if (getMockMode()) {
        setMockMode(false);
      }
    },
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: [QUERY_KEY.HOME] });
      const previousHome = queryClient.getQueryData<HomeSchema>([QUERY_KEY.HOME]);
      queryClient.setQueryData<HomeSchema>([QUERY_KEY.HOME], (old) => (old ? { ...old, isLogin: false } : old));
      return { previousHome };
    },
    // 화면은 이미 로그인 페이지로 넘어간 뒤라서, 실패 안내는 훅에서 직접 띄워요.
    onError: (_error, _variables, context) => {
      if (context?.previousHome) {
        queryClient.setQueryData([QUERY_KEY.HOME], context.previousHome);
      }
      useToastStore.getState().addToast({
        status: "error",
        title: "로그아웃 실패",
        description: "로그아웃에 실패했습니다. 다시 시도해주세요.",
      });
    },
    onSuccess: () => {
      USER_SCOPED_QUERY_KEYS.forEach((key) => queryClient.removeQueries({ queryKey: [key] }));
      return queryClient.invalidateQueries({ queryKey: [QUERY_KEY.HOME] });
    },
  });
};
