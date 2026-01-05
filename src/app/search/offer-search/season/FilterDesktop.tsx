import { Button, Dropdown, Flex, InputNumber, Space } from "antd"
import type { MenuProps } from "antd"
import classNames from "classnames"
import { filter, find, identity, pickBy } from "lodash"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import queryString from "query-string"
import React, { JSX, useCallback, useEffect, useState } from "react"
import { DownOutlined } from "@ant-design/icons"
import { faArrowRight, faCheck } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { serviceKey } from "@util/constant"
import { ICON_STAR } from "@/public/icons"

export const FilterDesktop = () => {
  const [priceStart, setPriceStart] = useState<string | null>("")
  const [priceEnd, setPriceEnd] = useState<string | null>("")
  const [totalEpScore, setTotalEpScore] = useState<RatingValue>()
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
  }, [priceStart, priceEnd, totalEpScore, services, router, pathname, searchParams])

  const clearFilter = useCallback(() => {
    router.push(pathname + "?" + queryString.stringify({ keyword: searchParams.get("keyword") }))
  }, [pathname, searchParams, router])

  enum RatingValue {
    TOTAL_EP_SCORE_LV4 = "TOTAL_EP_SCORE_LV4", // dưới 4*
    TOTAL_EP_SCORE_LV3 = "TOTAL_EP_SCORE_LV3", // từ 4*
    TOTAL_EP_SCORE_LV2 = "TOTAL_EP_SCORE_LV2", // từ 4.5*
    TOTAL_EP_SCORE_LV1 = "TOTAL_EP_SCORE_LV1", // 5*
  }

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

  const items: MenuProps["items"] = [
    {
      label: (
        <span className="flex justify-between items-center">
          <span className="grow">Tất cả</span>
          <FontAwesomeIcon icon={faCheck} className={classNames("text-teal_800", { hidden: totalEpScore })} />
        </span>
      ),
      key: "",
    },
    {
      label: (
        <span className="flex justify-between items-center">
          {RatingLabelMapping[RatingValue.TOTAL_EP_SCORE_LV1]}
          <FontAwesomeIcon icon={faCheck} className={classNames("text-teal_800", { hidden: !isRatingActive(RatingValue.TOTAL_EP_SCORE_LV1) })} />
        </span>
      ),
      key: RatingValue.TOTAL_EP_SCORE_LV1,
    },
    {
      label: (
        <span className="flex justify-between items-center">
          {RatingLabelMapping[RatingValue.TOTAL_EP_SCORE_LV2]}
          <FontAwesomeIcon icon={faCheck} className={classNames("text-teal_800", { hidden: !isRatingActive(RatingValue.TOTAL_EP_SCORE_LV2) })} />
        </span>
      ),
      key: RatingValue.TOTAL_EP_SCORE_LV2,
    },
    {
      label: (
        <span className="flex justify-between items-center">
          {RatingLabelMapping[RatingValue.TOTAL_EP_SCORE_LV3]}
          <FontAwesomeIcon icon={faCheck} className={classNames("text-teal_800", { hidden: !isRatingActive(RatingValue.TOTAL_EP_SCORE_LV3) })} />
        </span>
      ),
      key: RatingValue.TOTAL_EP_SCORE_LV3,
    },
    {
      label: (
        <span className="flex justify-between items-center">
          {RatingLabelMapping[RatingValue.TOTAL_EP_SCORE_LV4]}
          <FontAwesomeIcon icon={faCheck} className={classNames("text-teal_800", { hidden: !isRatingActive(RatingValue.TOTAL_EP_SCORE_LV4) })} />
        </span>
      ),
      key: RatingValue.TOTAL_EP_SCORE_LV4,
    },
  ]

  const handleSelectMenu = (data: any) => {
    toggleRating(data.key)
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
              totalEpScore: data.key,
              ...serviceObj,
            },
            identity
          )
        )
    )
  }

  return (
    <>
      <Flex gap={24} className="bg-white p-2" justify="space-between">
        <Flex gap={12}>
          <Flex gap={8} align="center" justify="center">
            <span className={"text-start text-gray_900 text-[14px]"}>Khoảng giá: </span>
            <Flex gap={8} align="center" justify="center">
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
                    setPriceStart(value)
                  }}
                  className=" text-xs w-full h-[32px] flex items-center placeholder:text-neutral_400 caret-primary rounded-xl leading-5  focus:outline-primary"
                />
              </label>
              <FontAwesomeIcon icon={faArrowRight} size="lg" style={{ color: "#b1b1b1", fontWeight: "300" }} />
              <label className="relative text-xs  flex-1">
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
                    setPriceEnd(value)
                  }}
                  className="  text-xs w-full h-[32px] flex items-center placeholder:text-neutral_400 caret-primary rounded-xl leading-5  focus:outline-primary"
                />
              </label>
            </Flex>
          </Flex>
          <Flex gap={8} align="center" justify="center">
            <span className={"text-start text-gray_900 text-[14px]"}>Đánh giá shop: </span>
            <Dropdown menu={{ items, onClick: handleSelectMenu }} trigger={["click"]} arrow={true}>
              <a onClick={(e) => e.preventDefault()} className="text-gray_900">
                <Space className="w-[130px] justify-between text-[14px]">
                  {totalEpScore ? RatingLabelMapping[totalEpScore] : "Tất cả"}
                  <DownOutlined />
                </Space>
              </a>
            </Dropdown>
          </Flex>
        </Flex>
        <div>
          <Button onClick={clearFilter} className={classNames("flex items-center bg-orange_300 text-primary text-[14px] text-center h-[35px] leading-[35px] rounded-[8px] border-none")}>
            Xóa bộ lọc
          </Button>
        </div>
      </Flex>
    </>
  )
}
