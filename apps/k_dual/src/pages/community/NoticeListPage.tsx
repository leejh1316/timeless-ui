import { NOTICE_SEARCH_TYPES, NoticeSearchType, useFetchNoticeList } from "@src/api/endpoints/community";
import { Button } from "@src/components/base/Button";
import { Card } from "@src/components/base/Card";
import { Input } from "@src/components/base/Input";
import { Select } from "@src/components/base/Select";
import { communityPath } from "@src/utils/communityPath";
import { Pagination } from "@timeless-ui/react";
import clsx from "clsx";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import CommunityLayout from "./components/CommunityLayout";
import PostList from "./components/PostList";

const DEFAULT_SEARCH_TYPE: NoticeSearchType = "NoticeTitle";
const isSearchType = (value: string | null): value is NoticeSearchType => NOTICE_SEARCH_TYPES.some((type) => type.value === value);

const NoticeListPage = () => {
  // 검색 조건과 페이지를 주소에 두어서, 상세에서 뒤로 왔을 때 보던 목록으로 돌아와요.
  const [searchParams, setSearchParams] = useSearchParams();
  const typeParam = searchParams.get("type");
  const searchType = isSearchType(typeParam) ? typeParam : DEFAULT_SEARCH_TYPE;
  const keyword = searchParams.get("q") ?? "";
  const page = Math.max(Number(searchParams.get("page")) || 1, 1);

  const [typeInput, setTypeInput] = useState<NoticeSearchType>(searchType);
  const [keywordInput, setKeywordInput] = useState(keyword);
  useEffect(() => {
    setTypeInput(searchType);
    setKeywordInput(keyword);
  }, [searchType, keyword]);

  const { data, isLoading, isError, isPlaceholderData } = useFetchNoticeList({ searchType, keyword, page });

  const updateParams = (next: { type: NoticeSearchType; q: string; page: number }) => {
    const params = new URLSearchParams();
    if (next.q) {
      params.set("type", next.type);
      params.set("q", next.q);
    }
    if (next.page > 1) params.set("page", String(next.page));
    setSearchParams(params);
  };

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    updateParams({ type: typeInput, q: keywordInput.trim(), page: 1 });
  };

  // 고정글은 모든 페이지에 반복해서 내려와서 첫 페이지에서만 보여줘요.
  const items = page === 1 ? data?.items : data?.items.filter((item) => !item.isPinned);
  const totalPages = data?.totalPages ?? 1;

  const pagerButton =
    "pressable flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-icon-info hover:bg-bg-regular data-[disabled=true]:cursor-auto data-[disabled=true]:opacity-30";

  return (
    <>
      <title>공지사항 - K-dual</title>
      <CommunityLayout
        active="notice"
        filter={
          // 모바일은 한 줄에 나란히, PC의 좁은 단에서는 세로로 쌓아요.
          <form onSubmit={handleSearch} className="flex items-center gap-2 md:flex-col md:items-stretch">
            <Select.Root value={typeInput} onValueChange={(value) => setTypeInput(value as NoticeSearchType)}>
              <Select.Trigger size="md" className="shrink-0" aria-label="검색 기준">
                <Select.Value placeholder="검색 기준" />
                <Select.Icon />
              </Select.Trigger>
              <Select.Portal>
                <Select.View className="z-[60]">
                  <Select.Content>
                    {NOTICE_SEARCH_TYPES.map((type) => (
                      <Select.Item value={type.value} textValue={type.label} key={type.value}>
                        {type.label}
                      </Select.Item>
                    ))}
                  </Select.Content>
                </Select.View>
              </Select.Portal>
            </Select.Root>
            <Input
              inputSize="md"
              value={keywordInput}
              onChange={(event) => setKeywordInput(event.target.value)}
              placeholder="검색어를 입력해주세요"
              aria-label="검색어"
              className="min-w-0 flex-1 md:flex-none"
            />
            <Button type="submit" variant="primary" size="md" aria-label="검색" className="w-[42px] min-w-0! shrink-0 px-0! md:w-full">
              <Search size={20} strokeWidth={1.5} aria-hidden />
              <span className="hidden md:inline">검색</span>
            </Button>
          </form>
        }
      >
        {keyword && (
          <div className="mb-3 flex items-center justify-between gap-3 rounded-lg bg-bg-regular py-2 pr-2 pl-4">
            <p className="text-body-2 min-w-0 truncate text-text-sub">
              <span className="font-semibold text-text-main">{keyword}</span> 검색 결과예요
            </p>
            <Button variant="outline" size="xs" onClick={() => updateParams({ type: DEFAULT_SEARCH_TYPE, q: "", page: 1 })}>
              검색 지우기
            </Button>
          </div>
        )}

        <Card.Root className={clsx("p-2 transition-opacity duration-200", isPlaceholderData && "opacity-60")}>
          {/* 페이지나 검색 조건이 바뀌면 목록이 처음부터 다시 등장하도록 key를 줘요. */}
          <PostList
            key={`${searchType}-${keyword}-${page}`}
            items={items}
            isLoading={isLoading}
            isError={isError}
            getPostPath={communityPath.noticeDetail}
            emptyMessage={keyword ? "검색 결과를 찾지 못했어요. 다른 검색어로 찾아보세요." : "새 공지사항이 올라오면 여기에 보여드릴게요."}
            errorMessage="공지사항을 불러오지 못했어요. 잠시 후 다시 시도해주세요."
          />
        </Card.Root>

        {totalPages > 1 && (
          <Pagination.Root
            // Pagination은 항목 수를 받아서, 서버가 고정한 페이지당 10건으로 환산해요.
            totalItems={totalPages * 10}
            itemsPerPage={10}
            currentPage={page}
            onPageChange={(nextPage) => {
              if (nextPage === page) return;
              updateParams({ type: searchType, q: keyword, page: nextPage });
              window.scrollTo(0, 0);
            }}
            className="mt-5 flex items-center justify-center gap-1"
          >
            <Pagination.Prev aria-label="이전 페이지" className={pagerButton}>
              <ChevronLeft size={16} aria-hidden />
            </Pagination.Prev>
            <Pagination.Pages className="flex items-center gap-1">
              {(item) =>
                item.type === "page" ? (
                  <Pagination.Page
                    key={item.key}
                    page={item}
                    className="pressable h-8 min-w-8 cursor-pointer rounded-full px-2 text-[13px] font-medium text-text-sub tabular-nums hover:bg-bg-regular data-[state=active]:bg-bg-black data-[state=active]:font-semibold data-[state=active]:text-text-white"
                  />
                ) : (
                  <span key={item.key} className="px-1 text-[13px] text-text-disabled" aria-hidden>
                    ...
                  </span>
                )
              }
            </Pagination.Pages>
            <Pagination.Next aria-label="다음 페이지" className={pagerButton}>
              <ChevronRight size={16} aria-hidden />
            </Pagination.Next>
          </Pagination.Root>
        )}
      </CommunityLayout>
    </>
  );
};

export default NoticeListPage;
