import { isEmpty } from "lodash"
import { useSearchParams } from "next/navigation"
import { useCallback } from "react"
import { useInfiniteQuery, useQuery } from "@tanstack/react-query"
import { ProductApi } from "@/api/Client/ProductApi"
import { ProductSearchRequestParam } from "@/type/Search"

const fetcher = async (pageParam = 0, params?: ProductSearchRequestParam) => {
  const rs = await ProductApi.searchProductByImage({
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

export const useGetProductsByImage = (params?: ProductSearchRequestParam) => {
  const fn = useInfiniteQuery({
    queryKey: ["useGetProductsByImage", params],
    initialPageParam: 0,
    // initialData,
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

export const useGetImageRegionsQuery = () => {
  const searchParams = useSearchParams()
  const fetcher = useCallback(async () => {
    const rs = await ProductApi.getSearchImageRegions({
      imageId: searchParams.get("imageId") || undefined,
    })
    return rs.data
  }, [searchParams])

  const fn = useQuery({
    queryKey: ["useGetImageRegionsQuery"],
    queryFn: fetcher,
    refetchOnWindowFocus: false,
    retry: false,
  })
  return {
    ...fn,
  }
}
