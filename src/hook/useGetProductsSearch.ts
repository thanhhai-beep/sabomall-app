import { isEmpty } from "lodash"
import { useInfiniteQuery } from "@tanstack/react-query"
import { ProductApi } from "@/api/Client/ProductApi"
import { ProductSearchRequestParam } from "@/type/Search"

const fetcher = async (pageParam = 0, params?: ProductSearchRequestParam) => {
  const rs = await ProductApi.searchProduct({
    ...params,
    page: pageParam,
    size: 12,
  })

  return {
    data: rs?.data,
    pageCount: Number(rs?.headers["x-page-count"]),
    pageNumber: Number(rs?.headers["x-page-number"]),
  }
}

export const useGetProductsByText = (params?: ProductSearchRequestParam) => {
  const fn = useInfiniteQuery({
    queryKey: ["useGetProductsByText", params],
    initialPageParam: 0,
    initialData: undefined,
    queryFn: ({ pageParam = 0 }) => fetcher(pageParam, params),
    refetchOnWindowFocus: false,

    getNextPageParam: (lastPage: any) => {
      if (isEmpty(lastPage?.data)) {
        return undefined
      }
      return lastPage.pageNumber < lastPage.pageCount ? lastPage.pageNumber + 1 : undefined
    },
  })

  return {
    ...fn,
  }
}
