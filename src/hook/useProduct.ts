import { isEmpty } from "lodash"
import { ProductApi } from "@api/Client/ProductApi"
import { useInfiniteQuery, useQuery } from "@tanstack/react-query"
import { IProductDetail } from "@type/ProductDetail"
import { TProductGsaParams } from "@/type/Home"
import { IDataProductInfinity, TProductGsa } from "@/type/Product"

export const useGetProductAnalytics = (product: IProductDetail, options: { enabled?: boolean }) =>
  useQuery({
    queryKey: ["getProductAnalytics", product?.id ?? product?.oid],
    queryFn: () =>
      ProductApi.getProductAnalytics({
        productImages: product.productImages,
        skus: product.skus,
        totalSold: product.totalSold,
        salePrice: product.salePrice,
        productSaleInfoView: product.productSaleInfoView,
        categoryId: product.categoryId,
        soldOut: product.soldOut ? Number(product.soldOut) : undefined,
      }),
    refetchOnWindowFocus: false,
    enabled: options?.enabled,
  })

export const useGetListProductInfinity = (initialData: IDataProductInfinity, params: any) => {
  const pageSize = 16
  return useInfiniteQuery({
    initialPageParam: 0,
    initialData: initialData,
    queryKey: ["product-recommends.list_infinity", params],
    queryFn: async ({ pageParam }) => {
      const rs = await ProductApi.getProductRecommends({
        code: params?.code,
        params: {
          type: params?.type || "recommend",
          offset: pageParam,
          limit: pageSize,
        },
      })

      return {
        data: rs?.data,
        pageCount: Number(rs?.headers["x-page-count"]),
        pageNumber: Number(rs?.headers["x-page-number"]),
      }
    },
    getNextPageParam: (lastPage: any, allPages: any) => {
      if (isEmpty(lastPage?.data)) {
        return undefined
      }
      return lastPage.pageNumber < lastPage.pageCount ? allPages?.length * pageSize : undefined
    },
  })
}

export const useQueryGetProductGsa = (params: TProductGsaParams, enableOn: boolean) => 
  useQuery( {
    queryKey: [ "product.gsa", params.categoryId, params.rankType, params.isSelected ],
    queryFn: async (): Promise<TProductGsa[]> => {
      if ( !params.categoryId )
        return []
      const res=await ProductApi.getProductGsa( params )
      return res.data
    },
    enabled: enableOn,
  } )
