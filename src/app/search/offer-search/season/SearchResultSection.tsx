"use client"

import { EmptySeason } from "./EmptyResultSection"
import classNames from "classnames"
import { flattenDeep, isEmpty, map } from "lodash"
import { useSearchParams } from "next/navigation"
import React, { FC, useEffect, useMemo, useRef, useState } from "react"
import styled from "styled-components"
import { ModalReport } from "@app/search/section/ModalReport"
import { FloatButton } from "@component/FloatButton"
import { faCommentPen } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { InfiniteData } from "@tanstack/react-query"
import { ProductSearchRequestParam } from "@type/Search"
import { ItemProduct2 } from "@/component/ItemProduct/ItemProduct2"
import { SkeletonLoading } from "@/component/SkeletonLoading"
import { useCurrency } from "@/hook/currency/useCurrency"
import { useGetCategoryByKeyword } from "@/hook/useGetCategoryByKeyword"
import { useGetProductsByText } from "@/hook/useGetProductsSearch"

const StyledItemProduct = styled(ItemProduct2)`
  .product-item-inner {
    width: 100% !important;
  }
`
type Props = {
  isLogged?: boolean
}

const SearchResultSection: FC<Props> = ({ isLogged }) => {
  const [searchData, setSearchData] = React.useState<InfiniteData<any, unknown> | undefined>()
  const searchParams = useSearchParams()
  const [firstLoading, setFirstLoading] = React.useState(true)
  const { convertTargetToOriginCurrency, formatOriginCurrency } = useCurrency()
  const [showModalReport, setShowModalReport] = useState(false)
  const refParentHasScroll = useRef(null)
  const searchQuery = useMemo(() => {
    const searchQuery: ProductSearchRequestParam = {
      ...Object.fromEntries(searchParams.entries()),
      // sort: searchParams.get('sort') || 'createdAt:desc',
    }

    if (searchParams.get("priceStart")) {
      searchQuery.priceStart = convertTargetToOriginCurrency(Number(searchParams.get("priceStart")), false)?.amount
    }
    if (searchParams.get("priceEnd")) {
      searchQuery.priceEnd = convertTargetToOriginCurrency(Number(searchParams.get("priceEnd")), false)?.amount
    }
    if (searchParams.get("categoryId")) {
      // searchQuery.categoryId = searchParams.getAll("categoryId").map(Number)
      searchQuery.categoryId = Number(searchParams.get("categoryId"))
    }

    return searchQuery
  }, [convertTargetToOriginCurrency, searchParams])

  const { data, fetchNextPage, isFetching, isPending, hasNextPage } = useGetProductsByText(searchQuery)
  const { data: categories } = useGetCategoryByKeyword(searchQuery?.keyword || "")

  useEffect(() => {
    if (firstLoading && data) {
      setTimeout(() => {
        setFirstLoading(false)
      }, 1000)
    }
    setSearchData(data)
  }, [data, firstLoading])

  useEffect(() => {
    return () => {
      setSearchData(undefined)
      // setFirstLoading(true)
    }
  }, [])

  return (
    <div ref={refParentHasScroll} className={classNames("flex flex-col w-full", !isEmpty(categories) ? "mt-0" : "mt-[10px]")}>
      {firstLoading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 px-2 py-4">
          <SkeletonLoading keyProps={"loading"} loading={firstLoading} fetchData={fetchNextPage} hasMode={hasNextPage} />
        </div>
      )}

      {flattenDeep(searchData?.pages.map((e) => e.data!)).length > 0 ? (
        <div className="grid gap-2 px-2 py-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
          {isLogged && (
            <FloatButton
              refParentHasScroll={refParentHasScroll}
              title={"Đánh giá tìm kiếm"}
              buttonClassName={"bg-[#FFEAE3] text-primary rounded-r-lg"}
              prefixIcon={<FontAwesomeIcon icon={faCommentPen} />}
              onClick={() => setShowModalReport(true)}
            />
          )}
          {map(flattenDeep(searchData?.pages.map((e) => e.data!)), (product, index) => {
            return (
              <div key={product.oid + index} className="basis-1/2">
                <StyledItemProduct price={formatOriginCurrency(product.salePrice as number).formattedAmount} className="basis-1/2" enableSold data={product} />
              </div>
            )
          })}
          <SkeletonLoading keyProps={"fetching"} loading={isFetching} fetchData={fetchNextPage} hasMode={hasNextPage} />
        </div>
      ) : (
        !isPending && <EmptySeason isLogged={isLogged} />
      )}
      {isLogged && <ModalReport open={showModalReport} onCancel={() => setShowModalReport(false)} />}
    </div>
  )
}

export { SearchResultSection }
