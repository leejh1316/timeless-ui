import { Button } from "@src/components/base/Button";
import { TriangleAlert } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { isRouteErrorResponse, useLocation, useRouteError } from "react-router";

const describeError = (error: unknown) => {
  if (isRouteErrorResponse(error)) {
    return {
      name: `${error.status} ${error.statusText}`.trim(),
      message: typeof error.data === "string" ? error.data : JSON.stringify(error.data),
      stack: "",
    };
  }
  if (error instanceof Error) {
    return { name: error.name, message: error.message, stack: error.stack ?? "" };
  }
  return { name: "Unknown", message: String(error), stack: "" };
};

// 라우트 렌더링 중 예상하지 못한 에러가 나면 보여주는 화면이에요. 라우터의 errorElement로 연결돼요.
const ErrorPage = () => {
  const error = useRouteError();
  const location = useLocation();
  const [copied, setCopied] = useState(false);
  const isNotFound = isRouteErrorResponse(error) && error.status === 404;

  const log = useMemo(() => {
    const { name, message, stack } = describeError(error);
    return [
      `시각: ${new Date().toISOString()}`,
      `경로: ${location.pathname}${location.search}`,
      `브라우저: ${navigator.userAgent}`,
      `에러: ${name}: ${message}`,
      stack && `\n${stack}`,
    ]
      .filter(Boolean)
      .join("\n");
  }, [error, location.pathname, location.search]);

  useEffect(() => {
    console.error(error);
  }, [error]);

  // http로 접속한 환경에서는 clipboard API가 없어서 복사 버튼을 숨겨요.
  const canCopy = typeof navigator.clipboard?.writeText === "function";
  const handleCopy = async () => {
    await navigator.clipboard.writeText(log);
    setCopied(true);
  };

  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-bg-light p-5">
      <title>오류 - K-dual</title>
      <div className="shadow-icon-card animate-rise w-full max-w-xl rounded-xl bg-bg-white p-6 md:p-8">
        <div className="animate-pop flex h-12 w-12 items-center justify-center rounded-lg bg-red-50 text-red-700">
          <TriangleAlert size={24} strokeWidth={1.5} />
        </div>
        <h1 className="mt-5 text-[20px] leading-[1.4] font-semibold break-keep text-text-main">
          {isNotFound ? "페이지를 찾지 못했어요" : "화면을 보여주지 못했어요"}
        </h1>
        <p className="text-body-2 mt-1 break-keep text-text-sub">
          {isNotFound ? "주소를 다시 확인해주세요." : "다시 시도해도 같은 화면이 나오면 아래 에러 로그를 전달해주세요."}
        </p>

        <details className="mt-6" open={!isNotFound}>
          <summary className="cursor-pointer text-[14px] font-medium text-text-sub">에러 로그</summary>
          <pre className="mt-3 max-h-72 overflow-auto rounded-md bg-bg-regular p-4 text-[12px] leading-[1.6] break-all whitespace-pre-wrap text-text-sub">
            {log}
          </pre>
        </details>

        <div className="mt-6 flex flex-wrap gap-2">
          {canCopy && (
            <Button variant="outline" size="lg" className="flex-1" onClick={handleCopy}>
              {copied ? "복사했어요" : "로그 복사"}
            </Button>
          )}
          <Button
            variant="secondary"
            size="lg"
            className="flex-1"
            onClick={() => {
              window.location.href = "/";
            }}
          >
            홈으로
          </Button>
          <Button variant="primary" size="lg" className="flex-1" onClick={() => window.location.reload()}>
            다시 시도
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
