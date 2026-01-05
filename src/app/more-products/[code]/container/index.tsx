"use client"

import { StyledItemProduct } from "../style"
import { Spin } from "antd"
import { flattenDeep, isEmpty, uniqueId } from "lodash"
import { useParams, useSearchParams } from "next/navigation"
import React, { useEffect, useMemo } from "react"
import { LoadingOutlined } from "@ant-design/icons"
import { KeywordsSection } from "@app/more-products/[code]/section/keywordsSection"
import { SkeletonLoading } from "@component/SkeletonLoading"
import { faAngleLeft, faMagnifyingGlass } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { parseQueryStringToObject } from "@util/Common"
import { TitlePage } from "@/component/TitlePage"
import { useGetListProductInfinity } from "@/hook/useProduct"
import { IDataProductInfinity, IProduct } from "@/type/Product"

const initialData: IDataProductInfinity = {
  pages: [
    {
      data: [],
      pageCount: 1,
      pageNumber: 1,
    },
  ],
  pageParams: {},
}

const ContainerMoreProducts = () => {
  const { code } = useParams()
  const searchParams = useSearchParams()
  const type = searchParams.get("type") || "recommend"
  const [firstLoading, setFirstLoading] = React.useState(true)

  const { data, fetchNextPage, isFetchingNextPage, isFetching, hasNextPage } = useGetListProductInfinity(initialData, { code, type })
  const products = useMemo(() => flattenDeep(data?.pages?.filter((e) => !isEmpty(e.data) && !isEmpty(e))?.map((e) => e?.data?.products)), [data?.pages])
  const keywords = useMemo(() => (!isEmpty(data?.pages[0]?.data?.keywords) ? data?.pages[0]?.data?.keywords : []), [data?.pages])
  const title = useMemo(() => (!isEmpty(data?.pages[0]?.data) ? data?.pages[0]?.data?.name : ""), [data?.pages])
  const maxProductsRecommend = 1000

  useEffect(() => {
    if (firstLoading && data) {
      setTimeout(() => {
        setFirstLoading(false)
      }, 1000)
    }
  }, [data, firstLoading])

  return (
    <div className="bg-[#f7f7f7] min-h-screen">
      <TitlePage
        className="bg-white"
        title={title}
        leftIcon={<FontAwesomeIcon icon={faAngleLeft} className={"text-[19px] text-[#1A1A1A] font-light"} onClick={() => window.history.back()} />}
        rightIcon={<FontAwesomeIcon icon={faMagnifyingGlass} className={"text-[19px] text-[#1A1A1A] font-light"} onClick={() => (window.location.href = "/search")} />}
      />

      <KeywordsSection keywords={keywords} />

      <div className=" flex flex-col px-2 py-4 gap-2 bg-gray-50 mt-[76px]">
        <div className=" grid grid-cols-2 gap-2">
          {products?.map((product: IProduct) => {
            const url = parseQueryStringToObject(product?.url || "")
            return <StyledItemProduct key={uniqueId("product_item_")} data={product} enableSold href={"/products/detail-" + "u." + url} />
          })}
          <SkeletonLoading keyProps={"loading"} loading={firstLoading || isFetching} fetchData={fetchNextPage} hasMode={hasNextPage} />
        </div>
        {products?.length < maxProductsRecommend && (
          <div className="w-full flex items-center justify-center h-[50px] bg-transparent">{isFetchingNextPage && <Spin indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} />}</div>
        )}
      </div>
    </div>
  )
}

export default ContainerMoreProducts
