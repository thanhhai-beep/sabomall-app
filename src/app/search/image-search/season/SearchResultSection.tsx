"use client"

import { EmptySeason } from "../../offer-search/season/EmptyResultSection"
import classNames from "classnames"
import { find, findIndex, flattenDeep, join, map, split } from "lodash"
import Image from "next/image"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import React, { useEffect, useMemo, useState } from "react"
import { getImageSize } from "react-image-size"
import styled from "styled-components"
import { useImmer } from "use-immer"
import { ServicesContainer } from "@app/search/container/ServicesContainer"
import { FilterDrawer } from "@app/search/section/FilterDrawer"
import { faAngleLeft } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCurrency } from "@hook/currency"
import { InfiniteData } from "@tanstack/react-query"
import { ProductSearchRequestParam } from "@type/Search"
import { ItemProduct } from "@/component/ItemProduct"
import { SkeletonLoading } from "@/component/SkeletonLoading"
import { useGetImageRegionsQuery, useGetProductsByImage } from "@/hook/useGetProductsSearchByImage"
import { FilterDesktop } from "../../offer-search/season/FilterDesktop"

type Props = {
  imgBg: string
}

const StyledItemProduct = styled(ItemProduct)`
  .product-item-inner {
    width: 100% !important;
  }
`

const SearchResultSection = (props: Props) => {
  const [firstLoading, setFirstLoading] = React.useState(true)
  const [searchData, setSearchData] = React.useState<InfiniteData<any, unknown> | undefined>()
  const [sizeImageOrigin, setSizeImageOrigin] = useState({ width: 0, height: 0 })
  const [openFilter, setOpenFilter] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const { convertTargetToOriginCurrency } = useCurrency()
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

    return searchQuery
  }, [convertTargetToOriginCurrency, searchParams])

  // const [, setChangeBackground] = useState(false)
  // const handleChangeBackground = () => {
  //   if (window.scrollY >= 80) {
  //     setChangeBackground(true)
  //   } else {
  //     setChangeBackground(false)
  //   }
  // }

  // useEffect(() => {
  //   handleChangeBackground()
  //   window.addEventListener("scroll", handleChangeBackground)
  //   return () => {
  //     window.removeEventListener("scroll", handleChangeBackground)
  //   }
  // }, [])
  const { data, fetchNextPage, isFetching, hasNextPage } = useGetProductsByImage(searchQuery)
  const { data: imageRegions } = useGetImageRegionsQuery()

  const [listCropImage, setListCropImage] = useImmer<
    {
      region: string
      checked: boolean
    }[]
  >([])

  useEffect(() => {
    if (firstLoading && data) {
      setFirstLoading(false)
    }
    setSearchData(data)
    // return () => {
    //   setSearchData(undefined)
    //   setFirstLoading(true)
    // }
  }, [data, firstLoading])

  useEffect(() => {
    const getSize = async () => await getImageSize(props.imgBg)
    getSize().then((size) => setSizeImageOrigin(size))
  }, [props.imgBg])

  useEffect(() => {
    const listRegion = split(imageRegions?.yoloCropRegion, ";")
    const region = searchParams.get("region")
    const findIdx = findIndex(listRegion, (item) => item === region)
    setListCropImage(
      map(listRegion, (region, index) => ({
        region,
        ...(index === (findIdx !== -1 ? findIdx : 0) ? { checked: true } : { checked: false }),
      }))
    )
  }, [imageRegions?.yoloCropRegion, searchParams, setListCropImage])

  useEffect(() => {
    // @ts-ignore: Add google analytics
    if (typeof window["gtag"] === "function") {
      // @ts-ignore: Add google analytics
      window["gtag"]("event", "view_search_result", {
        platform: "mobile_web",
        data: "image",
      })
    }
  }, [])

  return (
    <div className={`flex flex-col w-full  bg-center overscroll-none overflow-y-none h-screen bg-[#e4f4eb]`}>
      <div className="w-full z-0 absolute md:hidden">
        <img src={props.imgBg} className="w-full bg-cover object-cover max-h-screen" />

        <div>
          <div className="w-full h-full bg-black bg-opacity-50 absolute top-0 left-0"></div>
        </div>
      </div>

      <div className="mt-[20px] flex flex-row justify-between pb-2 pr-2 pl-1 z-[100] ">
        <div className="flex flex-row items-center ">
          <Link href={"/"}>
            <FontAwesomeIcon icon={faAngleLeft} className="text-white pr-2 w-6 h-6" />
          </Link>
          <Image src={props.imgBg} width={40} height={40} className="rounded-lg" alt={"Background Image"} />
          {listCropImage?.length > 1 && (
            <div className="flex flex-row overflow-x-scroll w-[300px] pr-2 no-scrollbar">
              {map(listCropImage, (item, index) => {
                const regionArr = item?.region?.split(",")
                const x0 = Number(regionArr?.[0])
                const y0 = Number(regionArr?.[1])
                const x1 = Number(regionArr?.[2])
                const y1 = Number(regionArr?.[3])

                const wOrigin = sizeImageOrigin.width
                const hOrigin = sizeImageOrigin.height

                const topR = x1
                const leftR = x0

                const wR = y0 - x0
                const hR = y1 - x1

                const wT = 40
                const hT = 40

                const bgSizeW = (wT / wR) * wOrigin
                const bgSizeH = (hT / hR) * hOrigin
                const bgPosT = (hT / hR) * topR
                const bgPosL = (wT / wR) * leftR

                return (
                  <div>
                    <div
                      key={index}
                      className={classNames(
                        "bg-white relative rounded-lg ml-2 w-[40px] h-[40px] overflow-hidden flex items-center justify-center cursor-pointer",
                        item?.checked ? "border border-primary" : "border border-white"
                      )}
                      onClick={() => {
                        const currentQuery = Object.fromEntries(searchParams.entries())
                        const newQuery = {
                          ...currentQuery,
                          region: item?.region,
                        }
                        const query = join(
                          map(Object.entries(newQuery), ([key, val]) => `${key}=${val}`),
                          "&"
                        )
                        router.replace(`/search/image-search?${query}`)
                        setListCropImage((draft) => {
                          const findChecked = find(draft, (item) => item.checked)
                          findChecked!.checked = false
                          draft[index].checked = true
                        })
                      }}
                    >
                      {/* {item?.checked && (
                    <div className="absolute z-10 top-0 right-0 w-5 h-5 flex items-center justify-center bg-primary text-white">
                      <i className="fa-regular fa-check"></i>
                    </div>
                  )} */}
                      <div
                        style={{
                          width: `${wT}px`,
                          height: `${hT}px`,
                          display: "block",
                          backgroundImage: `url("${props.imgBg}")`,
                          backgroundSize: `${bgSizeW}px ${bgSizeH}px`,
                          backgroundPosition: `-${bgPosL}px -${bgPosT}px`,
                        }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
      <div className="rounded-tl-lg rounded-tr-lg h-screen md:h-[calc(100vh-240px)] z-50 overscroll-y overflow-y-auto">
        <ServicesContainer setOpenFilter={setOpenFilter} searchQuery={searchQuery} />
        <div className="hidden mt-2 mb-1 md:block">
          <FilterDesktop />
        </div>
        {isFetching && (
          <div className="grid grid-cols-2 gap-2 px-2 py-2">
            <SkeletonLoading loading={true} fetchData={() => {}} hasMode={hasNextPage} />
          </div>
        )}
        {flattenDeep(searchData?.pages.map((e) => e.data!)).length > 0 ? (
          <div className="grid grid-cols-2 gap-2 px-2 py-2 md:grid-cols-4 lg:grid-cols-5 md:gap-4">
            {map(flattenDeep(searchData?.pages.map((e) => e.data!)), (product, index) => {
              return (
                <div key={product.id + index} className="basis-1/2">
                  <StyledItemProduct className="basis-1/2" key={product.id + index} enableSold data={product} target="_blank" />
                </div>
              )
            })}
            <SkeletonLoading loading={isFetching} fetchData={fetchNextPage} hasMode={hasNextPage} />
          </div>
        ) : !firstLoading ? (
          !isFetching ? (
            <EmptySeason />
          ) : (
            <SkeletonLoading loading={true} fetchData={() => {}} hasMode={hasNextPage} />
          )
        ) : (
          <SkeletonLoading loading={true} fetchData={() => {}} hasMode={hasNextPage} />
        )}
      </div>
      <FilterDrawer onClose={() => setOpenFilter(false)} open={openFilter} />
    </div>
  )
}

export { SearchResultSection }
