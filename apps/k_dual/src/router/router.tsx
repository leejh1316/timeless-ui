import App from "@src/App";
import RouteGuard from "@src/components/auth/RouteGuard";
import AppProcess from "@src/pages/AppProcess";
import DashboardPage from "@src/pages/dashboard/DashboardPage";
import ErrorPage from "@src/pages/error/ErrorPage";
import LearningDetail from "@src/pages/learning-detail/LearningDetail";
import LearningLog from "@src/pages/learning-log/LearningLog";
import FinalResultPage from "@src/pages/final-result/FinalResultPage";
import LoginPage from "@src/pages/login/LoginPage";
import NoticeListPage from "@src/pages/community/NoticeListPage";
import NoticeDetailPage from "@src/pages/community/NoticeDetailPage";
import CourseNoticeListPage from "@src/pages/community/CourseNoticeListPage";
import CourseNoticeDetailPage from "@src/pages/community/CourseNoticeDetailPage";

import type { RouteHandle } from "@src/components/layout/navigation";
import { communityPath } from "@src/utils/communityPath";
import { createBrowserRouter, RouteObject } from "react-router";

const handle = (value: RouteHandle) => value;

export const PATH = {
  NOT_FOUND: `*`,
};
export interface RouteConfig {
  path: string;
  element: React.ReactNode | null;
  name: string;
  handle: {
    crumb: string;
  };
}

export const PAGE_ROUTES: {} = {} as const;

export const routes: RouteObject[] = [
  {
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <AppProcess />,
        children: [
          {
            index: true,
            element: <DashboardPage />,
            handle: handle({ category: "home" }),
          },
          {
            path: "learning-log",
            element: <LearningLog />,
            handle: handle({ category: "learning-log" }),
          },
          {
            path: "learning-log/:id",
            element: <LearningLog />,
            handle: handle({ category: "learning-log" }),
          },
          {
            path: "learning-log/:id/detail/:week",
            element: <LearningDetail />,
            handle: handle({
              category: "learning-log",
              sub: { title: "학습활동서 작성", back: (params) => `/learning-log/${params.id}` },
            }),
          },
          {
            path: "learning-log/:id/final-result",
            element: <FinalResultPage />,
            handle: handle({
              category: "learning-log",
              sub: { title: "최종결과물 제출", back: (params) => `/learning-log/${params.id}` },
            }),
          },
          {
            path: "community",
            element: <NoticeListPage />,
            handle: handle({ category: "community" }),
          },
          {
            path: "community/notice/:id",
            element: <NoticeDetailPage />,
            handle: handle({
              category: "community",
              sub: { title: "전체 공지", back: () => communityPath.noticeList() },
            }),
          },
          {
            path: "community/course",
            element: <CourseNoticeListPage />,
            handle: handle({ category: "community" }),
          },
          {
            path: "community/course/:lmsId",
            element: <CourseNoticeListPage />,
            handle: handle({ category: "community" }),
          },
          {
            path: "community/course/:lmsId/:boardId/:postNo",
            element: <CourseNoticeDetailPage />,
            handle: handle({
              category: "community",
              sub: { title: "교과 공지", back: (params) => communityPath.courseNoticeList(params.lmsId) },
            }),
          },
        ],
      },
      {
        path: "/login",
        element: <LoginPage />,
        handle: handle({ category: "login" }),
      },
    ],
  },
];

const router = createBrowserRouter(routes);

export default router;
