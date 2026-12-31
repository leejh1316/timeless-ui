import { useLogoutMutation } from "@src/api/endpoints/login";
import { useFetchMyInfo } from "@src/api/endpoints/my";
import { MyInfoSchema } from "@src/api/schema/my/my-info";
import { Popover } from "@timeless-ui/react";
import { useNavigate } from "react-router";
import { Avatar } from "../base/Avatar";
import { Button } from "../base/Button";
import { Skeleton } from "../base/Skeleton";

const profileImageUrl = (data?: MyInfoSchema) => (data?.profileImg ? `/kdual/${data.profileImg}` : undefined);

const User = () => {
  const { data, isLoading } = useFetchMyInfo();
  return (
    <Popover.Root placement="bottom-end">
      <Popover.Trigger asChild>
        <Button aria-label="내 정보" className="flex shrink-0 items-center gap-2 rounded-full p-1 hover:bg-bg-regular md:pr-3">
          <Avatar name={data?.name || ""} profileImageUrl={profileImageUrl(data)} loading={isLoading} />
          <span className="hidden text-[14px] font-medium text-text-main md:block">
            {isLoading ? <Skeleton className="h-4 w-12" /> : data?.name}
          </span>
        </Button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.View className="z-40">
          <UserDetail userDetail={data} loading={isLoading} />
        </Popover.View>
      </Popover.Portal>
    </Popover.Root>
  );
};

interface UserDetailProps {
  userDetail?: MyInfoSchema;
  loading?: boolean;
}
const UserDetail = ({ userDetail, loading }: UserDetailProps) => {
  const navigate = useNavigate();
  const { mutate: logout, isPending } = useLogoutMutation();
  const handleLogout = () => {
    // 로그아웃 응답을 기다리지 않고 바로 이동해요. 실패하면 훅에서 로그인 상태를 되돌려요.
    logout();
    navigate("/login", { replace: true });
  };

  const rows: { label: string; value?: string; wide?: boolean }[] = [
    { label: "이메일", value: userDetail?.email, wide: true },
    { label: "전화", value: userDetail?.phone },
    { label: "학번", value: userDetail?.studentId },
    { label: "조직", value: userDetail?.organization },
    { label: "부서 / 팀", value: userDetail?.department },
  ];

  return (
    <Popover.Content className="shadow-16 mt-2 w-[calc(100vw-40px)] max-w-[335px] origin-top-right rounded-xl bg-bg-white p-5 ease-[cubic-bezier(0.34,1.4,0.64,1)]">
      <div className="flex items-center gap-3">
        <Avatar name={userDetail?.name ?? ""} profileImageUrl={profileImageUrl(userDetail)} size={48} loading={loading} />
        <div className="min-w-0">
          {loading ? (
            <>
              <Skeleton className="mb-1.5 h-5 w-16" />
              <Skeleton className="h-4 w-12" />
            </>
          ) : (
            <>
              <div className="truncate text-[16px] leading-[1.4] font-semibold text-text-main">{userDetail?.name ?? "-"}</div>
              <div className="text-caption-1 text-text-info">{userDetail?.role ?? "-"}</div>
            </>
          )}
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4 border-t border-line-light pt-5">
        {rows.map((row) => (
          <div key={row.label} className={row.wide ? "col-span-2" : undefined}>
            <dt className="text-caption-2 text-text-info">{row.label}</dt>
            <dd className="mt-0.5 text-[14px] leading-[1.45] break-all text-text-main">
              {loading ? <Skeleton className="h-5 w-24" /> : row.value || "-"}
            </dd>
          </div>
        ))}
      </dl>

      <Button variant="secondary" size="md" full className="mt-5" onClick={handleLogout} loading={isPending} disabled={loading}>
        로그아웃
      </Button>
    </Popover.Content>
  );
};

export default User;
