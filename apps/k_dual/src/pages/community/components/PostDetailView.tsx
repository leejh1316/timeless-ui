import { AdjacentPost, PostDetail, PostFile } from "@src/api/schema/community/post";
import { Card } from "@src/components/base/Card";
import { Skeleton } from "@src/components/base/Skeleton";
import { ArrowLeft, ChevronDown, ChevronUp, Download } from "lucide-react";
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
  listPath: string;
  getPostPath: (id: string) => string;
  /** 본문과 따로 조회한 첨부파일. 넘기지 않으면 `post.files`를 보여줘요. */
  files?: PostFile[];
  isFilesLoading?: boolean;
  isFilesError?: boolean;
}
const PostDetailView = ({
  post,
  isLoading,
  isError,
  category,
  listPath,
  getPostPath,
  files,
  isFilesLoading,
  isFilesError,
}: PostDetailViewProps) => {
  const fileList = files ?? post?.files ?? [];
  const showFiles = isFilesLoading || isFilesError || fileList.length > 0;

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <Link
        to={listPath}
        viewTransition
        className="flex w-fit items-center gap-1 text-sm font-medium text-gray-500 transition-colors hover:text-teal-600"
      >
        <ArrowLeft size={16} aria-hidden /> 목록으로
      </Link>

      <Card.Root className="w-full px-5 py-6 hover:shadow-sm md:px-8 md:py-8">
        {isLoading && (
          <div className="space-y-3">
            <Skeleton className="h-7 w-3/4 rounded-md" />
            <Skeleton className="h-4 w-1/3 rounded-md" />
            <Skeleton className="mt-6 h-48 w-full rounded-xl" />
          </div>
        )}
        {isError && (
          <p className="py-16 text-center text-sm text-gray-500">
            글을 불러오지 못했어요. 목록에서 다시 선택해주세요.
          </p>
        )}
        {post && !isLoading && (
          <article>
            <header className="border-b border-gray-100 pb-5">
              <p className="text-primary-600 mb-2 text-xs font-semibold">{category}</p>
              <h1 className="text-lg leading-snug font-bold break-words text-gray-900 md:text-xl">{post.title}</h1>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px] text-gray-500">
                <span>{post.author}</span>
                <span className="h-2.5 w-px bg-gray-300" />
                <span>{post.regDate}</span>
              </div>
            </header>

            <div className="py-6">
              <PostContent html={post.contentHtml} />
            </div>

            {showFiles && (
              <section className="border-t border-gray-100 pt-5">
                <h2 className="mb-3 text-sm font-semibold text-gray-900">첨부파일</h2>
                {isFilesLoading && <Skeleton className="h-11 w-full rounded-xl" />}
                {isFilesError && (
                  <p className="text-sm text-gray-500">첨부파일을 불러오지 못했어요. 잠시 후 다시 시도해주세요.</p>
                )}
                <ul className="flex flex-col gap-2">
                  {fileList.map((file) => (
                    <li key={file.link}>
                      <a
                        href={`${__API_BASE_URL__}${file.link}`}
                        download
                        className="flex items-center gap-3 rounded-xl bg-gray-50 px-4 py-3 text-sm text-gray-800 transition-colors hover:bg-gray-100"
                      >
                        <Download size={16} className="shrink-0 text-gray-500" aria-hidden />
                        <span className="min-w-0 flex-1 break-all">{file.name}</span>
                        {file.size > 0 && <span className="shrink-0 text-xs text-gray-400">{formatFileSize(file.size)}</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>
        )}
      </Card.Root>

      {post && !isLoading && (post.adjacent.prev || post.adjacent.next) && (
        <Card.Root className="w-full px-3 py-2 hover:shadow-sm md:px-5">
          <AdjacentLink label="이전 글" icon={<ChevronUp size={16} aria-hidden />} post={post.adjacent.prev} getPostPath={getPostPath} />
          <AdjacentLink label="다음 글" icon={<ChevronDown size={16} aria-hidden />} post={post.adjacent.next} getPostPath={getPostPath} />
        </Card.Root>
      )}
    </div>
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
    <Link to={getPostPath(post.id)} className="flex items-center gap-3 rounded-xl px-2 py-3 text-sm transition-colors hover:bg-gray-50">
      <span className="flex shrink-0 items-center gap-1 font-medium text-gray-500">
        {icon}
        {label}
      </span>
      <span className="min-w-0 flex-1 truncate text-gray-800">{post.title}</span>
    </Link>
  );
};

export default PostDetailView;
