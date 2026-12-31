import { NOTICE_SEARCH_TYPES, NoticeSearchType, useFetchNoticeList } from "@src/api/endpoints/community";
import { Button } from "@src/components/base/Button";
import { Card } from "@src/components/base/Card";
import { Input } from "@src/components/base/Input";
import { Select } from "@src/components/base/Select";
import { Page } from "@src/components/layout/Page";
import { communityPath } from "@src/utils/communityPath";
import { Pagination } from "@timeless-ui/react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import CommunityTabs from "./components/CommunityTabs";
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

  return (
    <>
      <title>공지사항 - K-dual</title>
      <Page.Root className="mt-6 space-y-4 md:mt-10 md:space-y-6">
        <Page.Section>
          <Page.Content>
            <h2 className="text-xl font-bold md:text-2xl">커뮤니티</h2>
          </Page.Content>
        </Page.Section>
        <Page.Section>
          <Page.Content>
            <Card.Root className="w-full py-6 hover:shadow-sm md:py-8">
              <CommunityTabs active="notice" />
              <Card.Header className="mt-4 flex flex-col gap-4 px-5 md:mt-6 md:flex-row md:items-center md:justify-between md:px-8">
                <Card.Title>전체 공지</Card.Title>
                <form onSubmit={handleSearch} className="flex w-full items-center gap-2 md:w-auto">
                  <Select.Root value={typeInput} onValueChange={(value) => setTypeInput(value as NoticeSearchType)}>
                    <Select.Trigger className="shrink-0 text-sm" aria-label="검색 기준">
                      <Select.Value placeholder="검색 기준" />
                      <Select.Icon />
                    </Select.Trigger>
                    <Select.Portal>
                      <Select.View className="z-50">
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
                    value={keywordInput}
                    onChange={(event) => setKeywordInput(event.target.value)}
                    placeholder="검색어를 입력해주세요"
                    aria-label="검색어"
                    className="min-w-0 flex-1 py-3! md:w-56 md:flex-none"
                  />
                  <Button type="submit" color="primary" aria-label="검색" className="shrink-0 rounded-xl! p-3">
                    <Search size={18} aria-hidden />
                  </Button>
                </form>
              </Card.Header>

              <div className={isPlaceholderData ? "px-2 opacity-60 transition-opacity md:px-5" : "px-2 transition-opacity md:px-5"}>
                <PostList
                  items={items}
                  isLoading={isLoading}
                  isError={isError}
                  getPostPath={communityPath.noticeDetail}
                  emptyMessage={keyword ? "검색 결과를 찾지 못했어요. 다른 검색어로 찾아보세요." : "등록된 공지사항이 아직 없어요."}
                  errorMessage="공지사항을 불러오지 못했어요. 잠시 후 다시 시도해주세요."
                />
              </div>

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
                  className="mt-6 flex items-center justify-center gap-1 px-4"
                >
                  <Pagination.Prev className="cursor-pointer rounded-lg p-2 text-gray-500 hover:bg-gray-100 data-[disabled=true]:cursor-auto data-[disabled=true]:opacity-30">
                    <ChevronLeft size={18} aria-hidden />
                  </Pagination.Prev>
                  <Pagination.Pages className="flex items-center gap-1">
                    {(item) =>
                      item.type === "page" ? (
                        <Pagination.Page
                          key={item.key}
                          page={item}
                          className="data-[state=active]:bg-primary-600 h-9 min-w-9 cursor-pointer rounded-lg px-2 text-sm font-medium text-gray-600 hover:bg-gray-100 data-[state=active]:text-white"
                        />
                      ) : (
                        <span key={item.key} className="px-1 text-sm text-gray-400" aria-hidden>
                          ...
                        </span>
                      )
                    }
                  </Pagination.Pages>
                  <Pagination.Next className="cursor-pointer rounded-lg p-2 text-gray-500 hover:bg-gray-100 data-[disabled=true]:cursor-auto data-[disabled=true]:opacity-30">
                    <ChevronRight size={18} aria-hidden />
                  </Pagination.Next>
                </Pagination.Root>
              )}
            </Card.Root>
          </Page.Content>
        </Page.Section>
      </Page.Root>
    </>
  );
};

export default NoticeListPage;
