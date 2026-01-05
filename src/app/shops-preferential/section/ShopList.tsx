"use client"

import { EmptyShop } from "../components/EmptyShop"
import { LoadingShop } from "../components/LoadingShop"
import { useGetShopDiscountQuery } from "../hooks"
import { ShopItem } from "./ShopItem"
import { flattenDeep, isEmpty, map } from "lodash"
import { useSearchParams } from "next/navigation"
import { useMemo } from "react"
import { SkeletonLoading } from "@/component/SkeletonLoading"

export const ShopList = () => {
  const searchParams = useSearchParams()

  const searchQuery = useMemo(() => {
    return {
      ...Object.fromEntries(searchParams.entries()),
    }
  }, [searchParams])

  const { data, isLoading, isFetching, fetchNextPage } = useGetShopDiscountQuery(searchQuery)

  const shops = useMemo(() => flattenDeep(data?.pages?.filter((e) => !isEmpty(e.data))?.map((e) => e.data!)), [data?.pages])

  return (
    <div className="bg-white h-[calc(100vh-45px)] overflow-y-auto mt-[40px] p-4">
      <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-8 px-2">
        <SkeletonLoading keyProps={"loading"} loading={isLoading} fetchData={fetchNextPage}>
          <LoadingShop />
        </SkeletonLoading>
      </div>

      {shops.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-8 gap-2 px-2 mb-1">
          {map(shops, (shop, index) => {
            return (
              <div key={index} className="basis-1/8">
                <div key={index}>
                  <ShopItem shop={shop} />
                </div>
              </div>
            )
          })}
          <SkeletonLoading keyProps={"fetching"} loading={isFetching} fetchData={fetchNextPage}>
            <LoadingShop />
          </SkeletonLoading>
        </div>
      ) : (
        <EmptyShop />
      )}
    </div>
  )
}
