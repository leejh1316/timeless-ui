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

import { createBrowserRouter, RouteObject } from "react-router";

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
            handle: {
              category: "home",
            },
          },
          {
            path: "learning-log",
            element: <LearningLog />,
            handle: {
              category: "learning-log",
            },
          },
          {
            path: "learning-log/:id",
            element: <LearningLog />,
            handle: {
              category: "learning-log",
            },
          },
          {
            path: "learning-log/:id/detail/:week",
            element: <LearningDetail />,
            handle: {
              category: "learning-log",
              subject: "learning-detail",
            },
          },
          {
            path: "learning-log/:id/final-result",
            element: <FinalResultPage />,
            handle: {
              category: "learning-log",
              subject: "final-result",
            },
          },
          {
            path: "community",
            element: <NoticeListPage />,
            handle: {
              category: "community",
            },
          },
          {
            path: "community/notice/:id",
            element: <NoticeDetailPage />,
            handle: {
              category: "community",
            },
          },
          {
            path: "community/course",
            element: <CourseNoticeListPage />,
            handle: {
              category: "community",
            },
          },
          {
            path: "community/course/:lmsId",
            element: <CourseNoticeListPage />,
            handle: {
              category: "community",
            },
          },
          {
            path: "community/course/:lmsId/:boardId/:postNo",
            element: <CourseNoticeDetailPage />,
            handle: {
              category: "community",
            },
          },
        ],
      },
      {
        path: "/login",
        element: <LoginPage />,
        handle: {
          category: "login",
        },
      },
    ],
  },
];

const router = createBrowserRouter(routes);

export default router;
