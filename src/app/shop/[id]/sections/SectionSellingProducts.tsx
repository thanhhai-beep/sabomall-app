"use client"

import { EmptyProducts } from "../components/EmptyProducts"
import { useGetProductsByShop } from "../hooks"
import { flattenDeep, map } from "lodash"
import { useParams, useSearchParams } from "next/navigation"
import { useMemo } from "react"
import styled from "styled-components"
import { ItemProduct2 } from "@/component/ItemProduct/ItemProduct2"
import { SkeletonLoading } from "@/component/SkeletonLoading"
import { useCurrency } from "@/hook/currency"
import { ProductSearchRequestParam } from "@/type/Search"

const StyledItemProduct = styled(ItemProduct2)`
  .product-item-inner {
    width: 100% !important;
  }
`
export const SectionSellingProducts = () => {
  const params = useParams<{ id: string }>()
  const searchParams = useSearchParams()
  const { formatOriginCurrency, convertTargetToOriginCurrency } = useCurrency()

  const searchQuery = useMemo(() => {
    const searchQuery: ProductSearchRequestParam = {
      ...Object.fromEntries(searchParams.entries()),
      supplierId: params?.id,
      isFromTheSameSupplier: true,
    }

    if (searchParams.get("priceStart")) {
      searchQuery.priceStart = convertTargetToOriginCurrency(Number(searchParams.get("priceStart")), false)?.amount
    }
    if (searchParams.get("priceEnd")) {
      searchQuery.priceEnd = convertTargetToOriginCurrency(Number(searchParams.get("priceEnd")), false)?.amount
    }

    return searchQuery
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [convertTargetToOriginCurrency, searchParams])

  const { data, fetchNextPage, isFetching, isLoading } = useGetProductsByShop(searchQuery)

  const newData: any = data

  return (
    <div className="flex flex-col w-full h-[calc(100vh-235px)] overflow-y-auto md:h-auto md:overflow-y-hidden">
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4 lg:grid-cols-6 lg:gap-6 px-2">
        <SkeletonLoading keyProps={"loading"} loading={isLoading} fetchData={fetchNextPage} />
      </div>

      {flattenDeep(newData?.pages.map((e: any) => e.data!)).length > 0 ? (
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4 lg:grid-cols-6 lg:gap-6 px-2">
          {map(flattenDeep(newData?.pages.map((e: any) => e.data!)), (product: any, index) => {
            return (
              <div key={product.oid + index} className="basis-1/2">
                <StyledItemProduct repurchaseRate={product.repurchaseRate} price={formatOriginCurrency(product.salePrice as number).formattedAmount} className="basis-1/2" enableSold data={product} />
              </div>
            )
          })}
          <SkeletonLoading keyProps={"fetching"} loading={isFetching} fetchData={fetchNextPage} />
        </div>
      ) : (
        <EmptyProducts />
      )}
    </div>
  )
}
