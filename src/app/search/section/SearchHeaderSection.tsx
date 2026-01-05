"use client"

import { Flex, message, Upload, UploadFile, UploadProps } from "antd"
import { useCookies } from "next-client-cookies"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { useRouter } from "next/navigation"
import queryString from "query-string"
import { useEffect, useMemo, useState } from "react"
import React from "react"
import Resizer from "react-image-file-resizer"
import { ServicesContainer } from "@app/search/container/ServicesContainer"
import { CategorySection } from "@app/search/section/CategorySection"
import { FilterDrawer } from "@app/search/section/FilterDrawer"
import { faAngleLeft, faCamera } from "@fortawesome/pro-light-svg-icons"
import { faClose } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCurrency } from "@hook/currency"
import { ProductSearchRequestParam } from "@type/Search"
import { UploadApi } from "@/api/Client/UploadImage"
import ICON_SEARCH_FILTER from "@/public/icons/icon_search_filter.svg"
import ICON_SEARCH_FILTER_ACTIVE from "@/public/icons/icon_search_filter_active.svg"
import { getIdDetail1688, getUrlFromString, is1688ShortLink } from "@/util/help"
import { SearchHeaderDesktop } from "@/component/SearchHeaderDesktop"
import { FilterDesktop } from "../offer-search/season/FilterDesktop"

export const SearchHeaderSection = (props: { serverGetUrl?: (str: string) => Promise<any>; histories?: string[]; setHistories?: (str: string[]) => void; logged?: boolean; }) => {
  const [fileList, setFileList] = useState<UploadFile[]>([])
  const [fileLength, setFileLength] = useState(0)
  const [keyword, setKeyword] = useState("")
  const searchParams = useSearchParams()
  const { convertTargetToOriginCurrency } = useCurrency()
  const [openFilter, setOpenFilter] = useState(false)
  // const [historySearch, setHistorySearch] = useState([])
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

  const router = useRouter()
  const cookies = useCookies()
  const pathname = usePathname()
  const histories = props.histories || []
  useEffect(() => {
    if (fileLength == 1) {
      const formData = new FormData()
      if (Array.isArray(fileList)) {
        for (const file of fileList) {
          formData.append("file", new Blob([file as any]), file.name)
        }
      } else {
        return
      }
      if ((fileList[0]?.size || 0) >= 5242880) {
        alert("File upload không được lớn hơn 5MB")
        setFileLength(0)
        setFileList([])
        return
      } else {
        message.open({
          key: "updatable",
          type: "loading",
          content: "Đang tải ảnh...",
          duration: 0,
          icon: <i className="fa-solid fa-spinner-third text-primary animate-spin mr-1" />,
        })

        UploadApi.uploadImage(formData)
          .then((res) => {
            setFileLength(0)
            setFileList([])
            const data = res?.data
            // router.push("/search/image-search?imageId=" + data.imageId)
            if (pathname === "/search/image-search") {
              window.location.reload()
              return
            }
            if (pathname === "/search/offer-search") {
              window.location.replace("/search/image-search?imageId=" + data.imageId)
              return
            }
            window.location.href = "/search/image-search?imageId=" + data.imageId

            setKeyword("")
          })
          .catch(() => {
            alert("Upload ảnh thất bại!")
          })
          .finally(() => {
            message.destroy()
          })
      }
    }
  }, [fileList, fileLength, pathname])

  const resizeFile = (file: Blob) =>
    new Promise((resolve) => {
      Resizer.imageFileResizer(
        file,
        300,
        300,
        "JPEG",
        100,
        0,
        (uri) => {
          resolve(uri)
        },
        "file"
      )
    })

  const onSearch = async () => {
    if (keyword == "") {
      alert("Vui lòng nhập từ khóa")
      return
    }
    const str = getUrlFromString(keyword)
    if (str) {
      if (is1688ShortLink(str)) {
        // alert('Đúng định dạng chi tiết 1688 short link');
        if (props.serverGetUrl) {
          const data = await props.serverGetUrl(str)
          const idPart = data.split(".html")[0]

          const idParts = idPart.split("?id=")

          if (idParts.length == 1) {
            const valueUrl = queryString.parse(idParts[0])["wireless1688://ma.m.1688.com/plugin?url"]
            if (!valueUrl) {
              alert("không tìm thấy id sản phẩm")
              return
            } else {
              const id = getIdDetail1688(valueUrl.toString())
              if (id) {
                router.push("/products/detail-u." + id)
                return
              } else {
                alert("không tìm thấy id sản phẩm")
                return
              }
            }
          }
          const id = idParts[idParts.length - 1]
          if (!id) {
            alert("không tìm thấy id sản phẩm")
            return
          }
          router.push("/products/detail-u." + id)
          return
        }
        return
      } else {
        router.push("/products/detail-u." + getIdDetail1688(str))
        return
      }
    }

    // router.push("/search/offer-search?keyword=" + keyword)
    // window.location.href = "/search/offer-search?keyword=" + keyword
    // cookies.set("keyword", keyword)
    const newS = histories.filter((f: string) => f != keyword)
    newS.unshift(keyword)
    cookies.set("historySearch", JSON.stringify(newS.filter((_, i: number) => i < 10)), { domain: ".sabomall.com", path: "/", sameSite: "None", secure: true })
    // setHistorySearch(newS.filter((_, i: number) => i < 10))
    props.setHistories && props.setHistories(newS.filter((_, i: number) => i < 10))
    window.location.href = "/search/offer-search?" + queryString.stringify({ keyword })
    setTimeout(() => {
      setKeyword("")
    }, 500)
  }

  const uploadProps: UploadProps = {
    name: "file",
    multiple: false,
    action: undefined,
    accept: "image/*",
    fileList,
    beforeUpload: async (_, fileList) => {
      let check = true
      fileList.forEach((file: any) => {
        if (file.type !== "image/jpeg" && file.type !== "image/png" && file.type !== "image/gif" && file.type !== "image/jpg" && file.type !== "image/heic") {
          alert("Chỉ được upload file ảnh")
          check = false
          return false
        }
      })
      if (!check) return false
      let image: any = fileList[0]
      if (fileList[0]?.type !== "image/gif") image = await resizeFile(fileList[0])
      setFileList([image as UploadFile])
      setFileLength(fileList.length)
      return false
    },
    showUploadList: false,
  }
  if (searchParams.get("keyword") || searchParams.get("imageId")) {
    return (
      <div className="top-0 left-0 right-0 z-50 ">
        <div className={"flex flex-row px-2 pt-2 bg-white pb-2 md:hidden"}>
          <Link href={"/"} className="flex flex-row items-center justify-center mr-1">
            <FontAwesomeIcon icon={faAngleLeft} className="text-gray900 pt-[1px] w-6 h-6" />
          </Link>
          <div className="flex w-full flex-row h-8 bg-neutral_300 gap-2 rounded-xl py-[1px]  justify-between items-center z-10 ">
            {searchParams.get("keyword") ? (
              <div className="bg-gray_50 flex flex-col justify-center rounded-lg ml-1 mx-[1px] h-6 py-[2px] px-3  text-[12px] text-gray_700 font-normal">
                <div className="flex flex-row max-w-[calc(100vw-120px)]">
                  <div className="text-xs font-normal text-gray_700 line-clamp-1 mr-1">{searchParams.get("keyword")}</div>
                  <FontAwesomeIcon
                    icon={faClose}
                    className="text-gray_300 pt-[1px] w-[14px] h-[14px] mr-1"
                    onClick={(e) => {
                      e.stopPropagation()
                      cookies.set("keyword", "", { domain: ".sabomall.com", path: "/", sameSite: "None", secure: true })
                      router.push("/search")
                    }}
                  />
                </div>
              </div>
            ) : (
              <div></div>
            )}
            <Upload {...uploadProps}>
              <FontAwesomeIcon icon={faCamera} className="text-gray900 pt-[1px] w-6 h-6 mr-1" />
            </Upload>
          </div>
          <Flex align={"center"} className={"ml-2"}>
            <Image
              src={Object.keys(searchQuery).length > (searchQuery.categoryId ? 2 : 1) ? ICON_SEARCH_FILTER_ACTIVE : ICON_SEARCH_FILTER}
              alt={""}
              width={24}
              height={24}
              onClick={() => setOpenFilter(true)}
            />
          </Flex>
          <FilterDrawer open={openFilter} onClose={() => setOpenFilter(false)} />
        </div>
        <SearchHeaderDesktop serverGetUrl={props.serverGetUrl} logged={props.logged} />
        <div className="md:my-4">
          <CategorySection searchQuery={searchQuery} />
        </div>
        <ServicesContainer setOpenFilter={setOpenFilter} searchQuery={searchQuery} />
        <div className="hidden mt-4 md:block">
          <FilterDesktop />
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-row px-2 pt-2 bg-white pb-2 fixed top-0 left-0 right-0 z-50">
      <div className="flex flex-row items-center justify-center mr-1 relative">
        <a className="absolute top-0 left-0 w-full h-full cursor-pointer z-10" onClick={() => router.back()}></a>
        <FontAwesomeIcon icon={faAngleLeft} className="text-gray900 pt-[1px] w-6 h-6" />
      </div>
      <div className="flex w-full flex-row border-solid h-8 border-[1px] border-primary gap-2 rounded-xl py-[1px]  justify-center items-center z-10 bg-white">
        <input
          type="text"
          autoFocus
          onChange={(e) => {
            setKeyword(e.target.value)
          }}
          onKeyDown={(e) => {
            if (e.key == "Enter") {
              onSearch()
            }
          }}
          value={keyword}
          className=" text-gray-900 text-sm flex-1 outline-none border-none  mx-1 my-[6px] "
          placeholder="Bạn muốn mua gì hôm nay?"
        />

        <Upload {...uploadProps}>
          <FontAwesomeIcon icon={faCamera} className="text-gray900 relative top-[2px] w-6 h-6" />
        </Upload>

        <div className=" h-full mr-[1px] bg-gradient-to-r from-[#FF4000] to-[#FF7500]  px-2 rounded-xl text-center items-center content-center flex flex-col justify-center relative">
          <a
            className="absolute top-0 left-0 w-full h-full cursor-pointer z-10"
            onClick={() => {
              onSearch()
            }}
          ></a>
          <div className="text-[12px] text-white font-normal">Tìm kiếm</div>
        </div>
      </div>
    </div>
  )
}
