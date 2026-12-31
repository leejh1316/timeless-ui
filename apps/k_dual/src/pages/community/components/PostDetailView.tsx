import { AdjacentPost, PostDetail, PostFile } from "@src/api/schema/community/post";
import { Card } from "@src/components/base/Card";
import { Skeleton } from "@src/components/base/Skeleton";
import { Page } from "@src/components/layout/Page";
import { ChevronDown, ChevronUp, Download } from "lucide-react";
import { Link } from "react-router";
import PostContent from "./PostContent";

const formatFileSize = (bytes: number) => {
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(1)} MB`;
  if (bytes >= 1_000) return `${Math.round(bytes / 1_000)} KB`;
  return `${bytes} B`;
};

interface PostDetailViewProps {
  post?: PostDetail;
  isLoading: boolean;
  isError: boolean;
  /** 글 위에 작게 보여주는 분류 이름. 예: "전체 공지", 과목 이름 */
  category: string;
  getPostPath: (id: string) => string;
  /** 본문과 따로 조회한 첨부파일. 넘기지 않으면 `post.files`를 보여줘요. */
  files?: PostFile[];
  isFilesLoading?: boolean;
  isFilesError?: boolean;
}
const PostDetailView = ({ post, isLoading, isError, category, getPostPath, files, isFilesLoading, isFilesError }: PostDetailViewProps) => {
  const fileList = files ?? post?.files ?? [];
  const showFiles = isFilesLoading || isFilesError || fileList.length > 0;

  return (
    <>
      <Page.Section className="mt-4! md:mt-8!">
        <Card.Root className="p-5 md:p-8">
          {isLoading && (
            <div>
              <Skeleton className="mb-3 h-4 w-20" />
              <Skeleton className="mb-3 h-7 w-3/4" />
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="mt-8 h-48 w-full rounded-lg" />
            </div>
          )}
          {isError && <p className="text-body-2 py-16 text-center text-text-sub">글을 불러오지 못했어요. 목록에서 다시 선택해주세요.</p>}
          {post && !isLoading && (
            <article>
              <header className="border-b border-line-light pb-5">
                <p className="text-caption-1 font-semibold text-text-brand">{category}</p>
                <h1 className="text-title-3 mt-2 font-semibold break-words text-text-main">{post.title}</h1>
                <div className="text-caption-1 mt-3 flex flex-wrap items-center gap-1.5 text-text-info">
                  <span>{post.author}</span>
                  <span aria-hidden>·</span>
                  <span>{post.regDate}</span>
                </div>
              </header>

              <div className="py-7">
                <PostContent html={post.contentHtml} />
              </div>

              {showFiles && (
                <section className="border-t border-line-light pt-5">
                  <h2 className="text-body-2 mb-3 font-semibold text-text-main">첨부파일</h2>
                  {isFilesLoading && <Skeleton className="h-12 w-full" />}
                  {isFilesError && <p className="text-body-2 text-text-sub">첨부파일을 불러오지 못했어요. 잠시 후 다시 시도해주세요.</p>}
                  <ul className="flex flex-col gap-2">
                    {fileList.map((file) => (
                      <li key={file.link}>
                        <a
                          href={`${__API_BASE_URL__}${file.link}`}
                          download
                          className="pressable flex min-h-12 items-center gap-3 rounded-md bg-control-bg px-4 py-3 text-[14px] text-text-main [--press-scale:0.98] hover:bg-control-bg-hover"
                        >
                          <Download size={20} strokeWidth={1.5} className="shrink-0 text-icon-sub" aria-hidden />
                          <span className="min-w-0 flex-1 font-medium break-all">{file.name}</span>
                          {file.size > 0 && <span className="text-caption-2 shrink-0 text-text-sub">{formatFileSize(file.size)}</span>}
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </article>
          )}
        </Card.Root>
      </Page.Section>

      {post && !isLoading && (post.adjacent.prev || post.adjacent.next) && (
        <Page.Section className="mt-3!">
          <Card.Root className="p-2">
            <AdjacentLink label="이전 글" icon={<ChevronUp size={16} aria-hidden />} post={post.adjacent.prev} getPostPath={getPostPath} />
            <AdjacentLink label="다음 글" icon={<ChevronDown size={16} aria-hidden />} post={post.adjacent.next} getPostPath={getPostPath} />
          </Card.Root>
        </Page.Section>
      )}
    </>
  );
};

interface AdjacentLinkProps {
  label: string;
  icon: React.ReactNode;
  post: AdjacentPost | null;
  getPostPath: (id: string) => string;
}
const AdjacentLink = ({ label, icon, post, getPostPath }: AdjacentLinkProps) => {
  if (!post) return null;
  return (
    <Link
      to={getPostPath(post.id)}
      viewTransition
      className="pressable flex h-12 items-center gap-3 rounded-lg px-3 text-[14px] [--press-scale:0.98] hover:bg-bg-light"
    >
      <span className="flex shrink-0 items-center gap-1 font-medium text-text-info">
        {icon}
        {label}
      </span>
      <span className="min-w-0 flex-1 truncate text-text-main">{post.title}</span>
    </Link>
  );
};

export default PostDetailView;
