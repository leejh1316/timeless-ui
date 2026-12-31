import RouteGuard from "@src/components/auth/RouteGuard";
import DockBar from "@src/components/layout/DockBar";
import Gnb from "@src/components/layout/Gnb";
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";

const AppProcess = () => {
  const location = useLocation();
  useEffect(() => {
    // html의 scroll-behavior: smooth를 따르지 않고 바로 맨 위에서 시작해요.
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);
  return (
    <RouteGuard>
      <Gnb />
      {/* 모바일에서는 독 바나 바텀 버튼(최대 72px)에 가리지 않게 아래를 띄워요. */}
      <div className="pb-[calc(72px+env(safe-area-inset-bottom,0px))] md:pb-0">
        <Outlet />
      </div>
      <DockBar />
    </RouteGuard>
  );
};

export default AppProcess;
