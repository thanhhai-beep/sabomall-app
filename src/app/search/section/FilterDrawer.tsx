import { Flex, InputNumber } from "antd"
import classNames from "classnames"
import { filter, find, identity, pickBy } from "lodash"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import queryString from "query-string"
import React, { JSX, useCallback, useEffect, useState } from "react"
import { Drawer } from "@component/DesignSystem/Basic/Drawer"
import { drawerStyle } from "@component/Services/style"
import { faArrowRight, faClose } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { serviceKey, serviceLabel } from "@util/constant"
import { ICON_STAR } from "@/public/icons"

type Props = {
  onClose: () => void
  open: boolean
}

export const FilterDrawer = ({ onClose, open }: Props) => {
  const [priceStart, setPriceStart] = useState<string | null>("")
  const [priceEnd, setPriceEnd] = useState<string | null>("")
  const [totalEpScore, setTotalEpScore] = useState<RatingValue>()
  // const [sort, setSort] = useState<SortValue>()
  const [services, setServices] = useState<string[]>([])

  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    setPriceEnd(searchParams.get("priceEnd") || "")
    setPriceStart(searchParams.get("priceStart") || "")
    const validServices = serviceKey.filter((key) => searchParams.get(key))
    setServices(validServices)
    setTotalEpScore(searchParams.get("totalEpScore") as RatingValue)
  }, [searchParams])

  const isServiceActive = useCallback((key: string) => services.includes(key), [services])

  const onSelectService = useCallback(
    (key: string) => {
      if (services.includes(key)) {
        setServices(filter(services, (service) => service !== key) as string[])
      } else {
        setServices([...services, key])
      }
    },
    [services]
  )

  useEffect(() => {
    if (services.includes("shipIn48Hours") && services.includes("shipIn24Hours")) {
      const lastValueToFilter = find(services, (service) => service === "shipIn24Hours" || service === "shipIn48Hours") === "shipIn24Hours" ? "shipIn24Hours" : "shipIn48Hours"
      setServices(filter(services, (service) => service !== lastValueToFilter) as string[])
      return
    }
  }, [services])

  const toggleRating = useCallback(
    (value: RatingValue) => {
      if (totalEpScore === value) {
        setTotalEpScore(undefined)
      } else {
        setTotalEpScore(value)
      }
    },
    [totalEpScore]
  )

  const isRatingActive = useCallback((value: RatingValue) => totalEpScore === value, [totalEpScore])

  const onFilterByPrice = useCallback(() => {
    const serviceObj: { [key in string]: "true" | "" } = {}
    serviceKey?.forEach((s) => {
      serviceObj[s] = services.includes(s) ? "true" : ""
    })

    router.push(
      pathname +
        "?" +
        queryString.stringify(
          pickBy(
            {
              ...Object.fromEntries(searchParams.entries()),
              priceStart,
              priceEnd,
              // sort,
              totalEpScore,
              ...serviceObj,
            },
            identity
          )
        )
    )
    onClose()
  }, [priceStart, priceEnd, totalEpScore, services, router, pathname, searchParams, onClose])

  const clearFilter = useCallback(() => {
    router.push(pathname + "?" + queryString.stringify({ keyword: searchParams.get("keyword") }))
    onClose()
  }, [onClose, pathname, searchParams, router])

  return (
    <Drawer rootClassName={drawerStyle} maskClosable onClose={onClose} closeIcon={null} open={open} placement={"bottom"} height={260}>
      <div className={"text-center relative mb-4"}>
        <div className={"text-[16px] font-semibold text-gray_900 mt-1"}>Bộ lọc tìm kiếm</div>
        <FontAwesomeIcon className={"absolute top-[-2px] right-[-5px] text-base text-gray_600 w-5 h-5 "} icon={faClose} onClick={onClose} />
      </div>
      <Flex vertical gap={24}>
        <Flex vertical>
          <span className={"text-start text-gray_900"}>Dịch vụ khuyến mãi</span>
          <Flex wrap="wrap" className={"mt-2"} gap={8}>
            {/*<Radio.Group >*/}
            {serviceKey.map((key) => (
              <div
                key={key}
                className={classNames("text-xs border border-gray_50 cursor-pointer bg-gray_50 text-gray_700 py-1 px-3 rounded-lg leading-5", {
                  "border-primary text-primary bg-primary/10": isServiceActive(key),
                })}
                onClick={() => onSelectService(key)}
              >
                {serviceLabel[key]}
              </div>
              // <Radio.Button key={key} value={key} className={classNames('ml-2 before:w-0 border text-xs py-1 px-3 rounded-lg leading-5')}>{serviceLabel[key]}</Radio.Button>
            ))}
            {/*</Radio.Group>*/}
          </Flex>
        </Flex>
        <Flex vertical>
          <span className={"text-start text-gray_900"}>Khoảng giá</span>
          <Flex gap={8} className={"mt-2"} align={"center"}>
            <label className="relative flex-1 text-xs">
              <span className="absolute right-5 top-1/2 -translate-y-1/2 text-neutral_400 z-10">đ</span>
              <InputNumber
                pattern="[0-9]*"
                placeholder="Giá thấp nhất"
                value={priceStart}
                type="tel"
                onKeyDown={(e) => {
                  if (e.key == "Enter") {
                    onFilterByPrice()
                  }
                }}
                onChange={(value) => {
                  // const floatValues = /^[0-9]*$/
                  // if (e.target.value.match(floatValues) || e.target.value === "") {
                  //   setPriceStart(e.target.value)
                  //   // your function
                  // }
                  setPriceStart(value)
                }}
                className=" text-xs w-full h-[32px] flex items-center placeholder:text-neutral_400 caret-primary rounded-xl leading-5  focus:outline-primary"
              />
            </label>
            {/*<InputNumber*/}
            {/*  type="text"*/}
            {/*  value={priceStart}*/}
            {/*  placeholder="Giá thấp nhất"*/}
            {/*  controls={false}*/}
            {/*  className={"rounded-xl text-xs flex-1 px-2 py-[2px] leading-5"}*/}
            {/*  onChange={(value) => setPriceStart(value)}*/}
            {/*/>*/}
            <FontAwesomeIcon icon={faArrowRight} size="lg" style={{ color: "#b1b1b1", fontWeight: "300" }} />
            <label className="relative h-full inline-flex text-xs  flex-1">
              <span className="absolute right-5 top-1/2 -translate-y-1/2 text-neutral_400 z-10">đ</span>
              <InputNumber
                pattern="[0-9]*"
                placeholder="Giá cao nhất"
                value={priceEnd}
                type="tel"
                onKeyDown={(e) => {
                  if (e.key == "Enter") {
                    onFilterByPrice()
                  }
                }}
                onChange={(value) => {
                  // const floatValues = /^[0-9]*$/
                  // if (e.target.value.match(floatValues) || e.target.value === "") {
                  //   setPriceEnd(e.target.value)
                  //   // your function
                  // }
                  setPriceEnd(value)
                }}
                className="  text-xs w-full h-[32px] flex items-center placeholder:text-neutral_400 caret-primary rounded-xl leading-5  focus:outline-primary"
              />
            </label>
          </Flex>
        </Flex>
        <Flex vertical={true}>
          <span className={"text-start text-gray_900"}>Đánh giá shop</span>
          <Flex gap={8} className={"mt-2"} wrap={"wrap"}>
            {RatingItem.map((value) => (
              <span
                key={value}
                className={classNames("text-xs border border-gray_50 text-gray_700 px-3 py-1 rounded-lg bg-gray_50 leading-5", {
                  "border-primary text-primary bg-primary/10": isRatingActive(value),
                })}
                onClick={() => toggleRating(value)}
              >
                {
                  // !value ? "Tất cả" :
                  RatingLabelMapping[value]
                }
              </span>
            ))}
          </Flex>
        </Flex>
        {/*<div>{totalEpScore &&*/}
        {/*  <span className="[&>span]:inline-flex [&>span]:gap-1">{RatingLabelMapping[totalEpScore]}</span>}</div>*/}
      </Flex>

      <Flex gap={8}>
        <div onClick={clearFilter} className={classNames("mt-4 flex-1 bg-orange_300 text-primary text-[16px] text-center h-[40px] leading-[40px] rounded-[8px]")}>
          Xóa bộ lọc
        </div>
        <div onClick={onFilterByPrice} className={classNames("mt-4 flex-1 bg-primary text-[16px] text-white text-center h-[40px] leading-[40px] rounded-[8px]")}>
          Tìm kiếm
        </div>
      </Flex>
    </Drawer>
  )
}

// enum SortValue {
//   priceAsc = 'price:asc',
//   priceDesc = 'price:desc',
//   monthSoldAsc = 'monthSold:asc',
//   monthSoldDesc = 'monthSold:desc',
// }

enum RatingValue {
  TOTAL_EP_SCORE_LV4 = "TOTAL_EP_SCORE_LV4", // dưới 4*
  TOTAL_EP_SCORE_LV3 = "TOTAL_EP_SCORE_LV3", // từ 4*
  TOTAL_EP_SCORE_LV2 = "TOTAL_EP_SCORE_LV2", // từ 4.5*
  TOTAL_EP_SCORE_LV1 = "TOTAL_EP_SCORE_LV1", // 5*
}

const RatingItem = [
  // undefined,
  RatingValue.TOTAL_EP_SCORE_LV1,
  RatingValue.TOTAL_EP_SCORE_LV2,
  RatingValue.TOTAL_EP_SCORE_LV3,
  RatingValue.TOTAL_EP_SCORE_LV4,
]

const star = <img src={ICON_STAR} alt="star" className="w-5 h-5" />

const StarNumber = ({ value }: { value: string }) => (
  <>
    <span className="text-center font-medium">{value}</span> {star}
  </>
)

const RatingLabelMapping: { [key in RatingValue]: JSX.Element | string } = {
  [RatingValue.TOTAL_EP_SCORE_LV1]: (
    <span className="inline-grid items-center justify-center gap-1 grid-cols-[18px_auto]">
      <StarNumber value="5" />
    </span>
  ),
  [RatingValue.TOTAL_EP_SCORE_LV2]: (
    <span className="inline-grid items-center justify-center gap-1 grid-cols-[18px_20px_20px_20px_20px]">
      <StarNumber value="4.5" /> <FontAwesomeIcon icon={faArrowRight} style={{ color: "#b1b1b1" }} className={"w-4 h-4"} /> <StarNumber value="5" />
    </span>
  ),
  [RatingValue.TOTAL_EP_SCORE_LV3]: (
    <span className="inline-grid items-center justify-center gap-1 grid-cols-[18px_20px_20px_20px_20px]">
      <StarNumber value="4" /> <FontAwesomeIcon icon={faArrowRight} style={{ color: "#b1b1b1" }} className={"w-4 h-4"} /> <StarNumber value="4.5" />{" "}
    </span>
  ),
  [RatingValue.TOTAL_EP_SCORE_LV4]: (
    <span className="inline-grid items-center justify-center gap-1 grid-cols-[18px_20px_auto]">
      <StarNumber value="4" /> trở xuống
    </span>
  ),
}
