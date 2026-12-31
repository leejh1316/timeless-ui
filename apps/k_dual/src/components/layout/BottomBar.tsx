import { createPortal } from "react-dom";

/**
 * 모바일 화면 아래에 고정하는 바텀 버튼 영역. PC에서는 그리지 않아서, PC용 버튼은 본문에 따로 둬야 해요.
 *
 * 등장 애니메이션의 transform이 fixed 기준을 바꾸지 않도록 `body`에 그려요.
 * 폼 밖에 그려지므로 제출 버튼에는 `form` 속성으로 폼 id를 넘겨요.
 */
const BottomBar = ({ children }: { children: React.ReactNode }) => {
  return createPortal(
    <div className="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-line-light bg-bg-white md:hidden">
      <div className="mx-auto flex max-w-[600px] items-center gap-2 px-5 py-3">{children}</div>
    </div>,
    document.body,
  );
};

export default BottomBar;
