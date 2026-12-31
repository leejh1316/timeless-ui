import { Button } from "@src/components/base/Button";
import { Card } from "@src/components/base/Card";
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

  const buttonStyle = "rounded-lg px-4 py-2.5 text-sm font-medium";

  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-gray-50 p-4">
      <title>오류 - K-dual</title>
      <Card.Root className="w-full max-w-2xl p-6 md:p-8">
        <div className="flex items-center gap-3">
          <div className="bg-danger-50 text-danger-600 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
            <TriangleAlert size={22} />
          </div>
          <div className="min-w-0">
            <h1 className="text-lg font-bold text-gray-900">
              {isNotFound ? "페이지를 찾을 수 없습니다." : "예상하지 못한 오류가 발생했습니다."}
            </h1>
            <p className="mt-0.5 text-sm text-gray-600">
              {isNotFound ? "주소를 다시 확인해주세요." : "다시 시도해도 계속되면 아래 에러 로그를 전달해주세요."}
            </p>
          </div>
        </div>

        <details className="mt-6" open={!isNotFound}>
          <summary className="cursor-pointer text-sm font-medium text-gray-700">에러 로그</summary>
          <pre className="mt-2 max-h-80 overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs leading-relaxed break-all whitespace-pre-wrap text-gray-800">
            {log}
          </pre>
        </details>

        <div className="mt-6 flex flex-wrap justify-end gap-2">
          {canCopy && (
            <Button className={`${buttonStyle} hover:bg-gray-100`} onClick={handleCopy}>
              {copied ? "복사했습니다" : "로그 복사"}
            </Button>
          )}
          <Button
            className={`${buttonStyle} bg-gray-100 hover:bg-gray-200`}
            onClick={() => {
              window.location.href = "/";
            }}
          >
            홈으로
          </Button>
          <Button
            className={`${buttonStyle} bg-primary-600 hover:bg-primary-700 text-white`}
            onClick={() => window.location.reload()}
          >
            다시 시도
          </Button>
        </div>
      </Card.Root>
    </div>
  );
};

export default ErrorPage;
