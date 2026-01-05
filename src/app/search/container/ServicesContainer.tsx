import { Checkbox, Flex } from "antd"
import classNames from "classnames"
import { filter, find, identity, pickBy } from "lodash"
import Image from "next/image"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import queryString from "query-string"
import React, { useCallback, useEffect, useState } from "react"
import { Step } from "react-joyride"
import { TourCustom } from "@component/TourCustom"
import { ProductSearchRequestParam } from "@type/Search"
import { serviceKey, serviceLabel } from "@util/constant"
import { localStore } from "@util/LocalStore"
import ICON_SEARCH_FILTER from "@/public/icons/icon_search_filter.svg"
import ICON_SEARCH_FILTER_ACTIVE from "@/public/icons/icon_search_filter_active.svg"

const steps: Array<Step> = [
  // {
  //   target: ".tutorial--search__step1",
  //   content: (
  //     <>
  //       <h3 className={"text-xs m-0 font-semibold "}>Công cụ đặt hàng SaboMall</h3>
  //       <p className={"m-0 mt-1 text-xs text-gray_700"}>
  //         Sau khi cài đặt công cụ này, bạn có thể tìm kiếm, xem sản phẩm và thêm chúng vào giỏ hàng của SaboMall ngay từ giao diện của sàn 1688.com và taobao.com.{" "}
  //       </p>
  //       <Checkbox
  //         onChange={() => {
  //           localStore.setJson("hidePromoteExt", !localStore.getJson("hidePromoteExt"))
  //         }}
  //         className={"mt-2 text-xs text-gray_600"}
  //       >
  //         Không hiển thị lại
  //       </Checkbox>
  //     </>
  //   ),
  //   disableBeacon: true,
  //   placement: "bottom",
  //   isFixed: true,
  //   locale: {
  //     next: "Đã Hiểu",
  //     close: "Đã Hiểu",
  //     last: "Đã Hiểu",
  //   },
  //   styles: {
  //     spotlight: {
  //       borderRadius: 0,
  //     },
  //   },
  //   offset: 4,
  // },
  {
    target: ".tutorial--search__step2",
    content: (
      <>
        <h3 className={"text-sm m-0 font-medium "}>Được chọn lọc bởi 1688</h3>
        <p className={"m-0 mt-1 text-xs text-gray_700"}>Áp dụng bộ lọc này khi tìm kiếm để lọc ra những sản phẩm được đánh giá tốt bởi 1688. </p>
        <Checkbox
          onChange={() => {
            localStore.setJson("hideCertifiedFactory", !localStore.getJson("hideCertifiedFactory"))
          }}
          className={"mt-2 text-xs text-gray_600"}
        >
          Không hiển thị lại
        </Checkbox>
      </>
    ),
    disableBeacon: true,
    isFixed: true,
    placement: "bottom",
    locale: {
      next: "Đã Hiểu",
      close: "Đã Hiểu",
      last: "Đã Hiểu",
    },
    offset: 4,
  },
]

type Props = {
  openFilter?: boolean
  setOpenFilter?: (open: boolean) => void
  searchQuery: ProductSearchRequestParam
}

export const ServicesContainer = ({ setOpenFilter, searchQuery }: Props) => {
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const [openTour, setOpenTour] = useState(false)
  const router = useRouter()

  const isServiceActive = useCallback(
    (key: string) => {
      const keys = Object.keys(searchQuery)
      return keys.includes(key)
    },
    [searchQuery]
  )

  const onFilterByService = useCallback(
    (listService: any) => {
      const serviceObj: { [key in string]: "true" | "" } = {}
      serviceKey?.forEach((s) => {
        serviceObj[s] = listService.includes(s) ? "true" : ""
      })

      router.push(
        pathname +
          "?" +
          queryString.stringify(
            pickBy(
              {
                ...Object.fromEntries(searchParams.entries()),
                ...serviceObj,
              },
              identity
            )
          )
      )
    },
    [router, pathname, searchParams]
  )

  const onSelectService = useCallback(
    (key: string) => {
      let listService = serviceKey.filter((key) => searchParams.get(key))
      if (listService.includes(key)) {
        listService = filter(listService, (service) => service !== key) as string[]
      } else {
        listService = [...listService, key]
      }
      if (listService.includes("shipIn48Hours") && listService.includes("shipIn24Hours")) {
        const lastValueToFilter = find(listService, (service) => service === "shipIn24Hours" || service === "shipIn48Hours") === "shipIn24Hours" ? "shipIn24Hours" : "shipIn48Hours"
        listService = filter(listService, (service) => service !== lastValueToFilter) as string[]
      }
      onFilterByService(listService)
    },
    [onFilterByService, searchParams]
  )

  useEffect(() => {
    // const timeoutId = setTimeout(() => (!localStore.getJson("hideCertifiedFactory") || !localStore.getJson("hidePromoteExt")) && setOpenTour(true), 1000)
    const timeoutId = setTimeout(() => !localStore.getJson("hideCertifiedFactory") && setOpenTour(true), 1000)

    return () => clearTimeout(timeoutId)
  }, [])
  return (
    <>
      <Flex align={"center"} className={"bg-white overflow-hidden p-2 gap-2"}>
        <div className={classNames("flex flex-row  bg-white gap-2 no-scrollbar overflow-hidden", !openTour && "overflow-scroll")}>
          {serviceKey.map((key) => {
            return (
              <div
                key={key}
                className={classNames("text-xs border border-gray_50 whitespace-nowrap cursor-pointer bg-gray_50 text-gray_700 py-1 px-3 rounded-lg leading-5", {
                  "border-primary text-primary bg-primary/10": isServiceActive(key),
                  "tutorial--search__step2": !localStore.getJson("hideCertifiedFactory"),
                })}
                onClick={() => onSelectService(key)}
              >
                {serviceLabel[key]}
              </div>
            )
          })}
        </div>
        {pathname.includes("image-search") && (
          <a onClick={() => setOpenFilter?.(true)} className="md:hidden cursor-pointer">
            <Image src={Object.keys(searchQuery).length > 1 ? ICON_SEARCH_FILTER_ACTIVE : ICON_SEARCH_FILTER} alt="" width={24} height={24} />
          </a>
        )}
      </Flex>
      <TourCustom open={openTour} steps={steps} setOpen={setOpenTour} hideBackButton />
    </>
  )
}
