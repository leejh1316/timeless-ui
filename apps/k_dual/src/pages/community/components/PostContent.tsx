import DOMPurify from "dompurify";
import { useMemo } from "react";

// 에디터가 남긴 글꼴과 배경 지정은 앱 화면과 어긋나서 지우고, 강조에 쓰는 색과 굵기는 남겨요.
const REMOVED_STYLE_PROPS = ["font-family", "font-size", "line-height", "letter-spacing", "background", "background-color"];

const toProxyUrl = (url: string) => (url.startsWith("/") && !url.startsWith("//") ? `${__API_BASE_URL__}${url}` : url);

const sanitizePostHtml = (html: string) => {
  const template = document.createElement("template");
  template.innerHTML = DOMPurify.sanitize(html, {
    FORBID_TAGS: ["style", "form", "input", "button", "select", "textarea"],
    FORBID_ATTR: ["class", "id"],
  });

  template.content.querySelectorAll<HTMLElement>("*").forEach((el) => {
    REMOVED_STYLE_PROPS.forEach((prop) => el.style.removeProperty(prop));
    if (el.getAttribute("style") === "") el.removeAttribute("style");
    el.removeAttribute("face");
    el.removeAttribute("size");
  });
  // 본문의 상대 경로는 K-Dual 서버 기준이라 프록시 경로를 붙여요.
  template.content.querySelectorAll("img[src]").forEach((img) => {
    img.setAttribute("src", toProxyUrl(img.getAttribute("src") ?? ""));
    img.setAttribute("loading", "lazy");
  });
  template.content.querySelectorAll("a[href]").forEach((a) => {
    a.setAttribute("href", toProxyUrl(a.getAttribute("href") ?? ""));
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener noreferrer");
  });
  return template.innerHTML;
};

/** 게시물 본문 HTML을 소독해서 그려요. 스크립트와 폼 요소는 지워요. */
const PostContent = ({ html }: { html: string }) => {
  const sanitized = useMemo(() => sanitizePostHtml(html), [html]);
  return (
    <div
      className="text-body-1 overflow-x-auto leading-[1.7]! break-words text-text-main [&_a]:text-text-brand [&_a]:underline [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-md [&_li]:ml-5 [&_ol]:list-decimal [&_p]:min-h-[1em] [&_table]:border-collapse [&_td]:border [&_td]:border-line-regular [&_td]:p-2 [&_th]:border [&_th]:border-line-regular [&_th]:bg-bg-light [&_th]:p-2 [&_ul]:list-disc"
      dangerouslySetInnerHTML={{ __html: sanitized }}
    />
  );
};

export default PostContent;
