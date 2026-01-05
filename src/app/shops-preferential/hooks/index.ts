import { ShopDiscountParams, TShopPreferential } from "../types"
import axios from "axios"
import { isEmpty } from "lodash"
import { useInfiniteQuery } from "@tanstack/react-query"
import { appConfig } from "@/config/app"

const fetcher = async (pageParam = 0, params?: ShopDiscountParams) => {
  const rs = await axios.get<TShopPreferential[]>(process.env.NEXT_PUBLIC_API_ROOT + "/internal/shop-discount", {
    headers: {
      "X-Tenant": appConfig.tenant || "m26",
    },
    params: {
      ...params,
      page: pageParam,
      size: 12,
    },
  })
  return {
    data: rs?.data,
    pageCount: Number(rs?.headers["x-page-count"]),
    pageNumber: Number(rs?.headers["x-page-number"]),
    totalCount: Number(rs?.headers["x-total-count"]),
  }
}

export const useGetShopDiscountQuery = (params?: ShopDiscountParams) => {
  return useInfiniteQuery({
    queryKey: ["useGetShopDiscountQuery", params],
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
}
