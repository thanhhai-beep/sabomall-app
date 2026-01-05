import { isEmpty } from "lodash"
import { useInfiniteQuery, UseInfiniteQueryOptions, useQuery } from "@tanstack/react-query"
import { ProductApi } from "@/api/Client/ProductApi"
import { IProductDetail } from "@/type/ProductDetail"
import { ProductSearchRequestParam, TSupplier } from "@/type/Search"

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

export const useGetProductsByShop = (params?: ProductSearchRequestParam, options?: UseInfiniteQueryOptions) => {
  return useInfiniteQuery({
    queryKey: ["useGetProductsByShop", params],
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
    ...options,
  })
}

export const useGetSupplier = (arg: { supplierId: string }) => {
  return useQuery<TSupplier>({
    queryKey: ["useGetSupplier", arg],
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    queryFn: () => ProductApi.getSupplier(arg).then((r) => r.data),
  })
}

export const useGetProductDetail = (params: { oid: string }) => {
  return useQuery<IProductDetail>({
    queryKey: ["useGetProductDetail", params],
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    queryFn: () => ProductApi.getProductDetail(params).then((r) => r.data),
  })
}
