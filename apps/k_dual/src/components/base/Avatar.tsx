import clsx from "clsx";
import { User } from "lucide-react";
import { ComponentPropsWithRef, forwardRef, useState } from "react";
import { Skeleton } from "./Skeleton";

interface AvatarProps extends ComponentPropsWithRef<"div"> {
  name: string;
  /** 없거나 불러오지 못하면 사람 아이콘을 보여줘요. */
  profileImageUrl?: string;
  /**
   * 지름(px).
   * @defaultValue 32
   */
  size?: number;
  loading?: boolean;
}
const Avatar = forwardRef<React.ComponentRef<"div">, AvatarProps>((props, forwardedRef) => {
  const { className, name, profileImageUrl, size = 32, loading, style, ...elementProps } = props;
  // 불러오지 못한 주소를 기억해 두고 사람 아이콘으로 바꿔요. 주소가 바뀌면 다시 시도해요.
  const [failedUrl, setFailedUrl] = useState<string>();
  return (
    <div
      className={clsx("flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-bg-regular text-icon-info", className)}
      style={{ width: size, height: size, ...style }}
      {...elementProps}
      ref={forwardedRef}
    >
      {loading ? (
        <Skeleton className="h-full w-full rounded-full" />
      ) : profileImageUrl && failedUrl !== profileImageUrl ? (
        <img
          src={profileImageUrl}
          alt={`${name}의 프로필 이미지`}
          className="h-full w-full rounded-full object-cover"
          onError={() => setFailedUrl(profileImageUrl)}
        />
      ) : (
        <User size={Math.round(size * 0.5)} />
      )}
    </div>
  );
});

export { Avatar };
