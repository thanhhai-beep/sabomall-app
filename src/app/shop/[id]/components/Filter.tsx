import { InputNumber } from "antd"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { FC, useEffect, useState } from "react"
import { faArrowRight } from "@fortawesome/pro-regular-svg-icons"
import { faSquareDollar } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Button } from "@/component/DesignSystem/Basic"
import useQueryParams from "@/hook/useQueryParams"

type Props = {
  tab: string
  keyword: string | undefined
  setKeyword: (keyword: string | undefined) => void
}

export const Filter: FC<Props> = ({ tab, setKeyword }) => {
  const [priceStart, setPriceStart] = useState<string | null | undefined>(null)
  const [priceEnd, setPriceEnd] = useState<string | null | undefined>(null)
  const [isShowRangePrice, setIsShowRangePrice] = useState(false)

  const searchParams = useSearchParams()
  const { setQueryParams } = useQueryParams()
  const router = useRouter()
  const pathName = usePathname()

  useEffect(() => {
    if (searchParams.get("priceStart") || searchParams.get("priceEnd")) {
      setIsShowRangePrice(true)
    }
    setPriceStart(searchParams.get("priceStart"))
    setPriceEnd(searchParams.get("priceEnd"))
  }, [searchParams, setPriceEnd, setPriceStart, setIsShowRangePrice])

  const onSearch = () => {
    setQueryParams({
      ...Object.fromEntries(searchParams.entries()),
      priceStart,
      priceEnd,
    })
  }

  const onClearParams = () => {
    router.push(`${pathName}?tab=${tab}`)
    setPriceStart(undefined)
    setPriceEnd(undefined)
    setKeyword(undefined)
  }

  return (
    <div className="px-2 py-2">
      <div className="flex justify-between items-center mb-2">
        <div>
          <div className={`${isShowRangePrice ? "text-primary" : "text-gray_300"} text-xs`} onClick={() => setIsShowRangePrice(!isShowRangePrice)}>
            Khoảng giá
            <FontAwesomeIcon icon={faSquareDollar} className="ml-1" />
          </div>
        </div>
        {/* <div>
          <span className="text-xs" onClick={onClearParams}>
            Làm mới <FontAwesomeIcon icon={faRotateRight} className="ml-1" />
          </span>
        </div> */}
      </div>
      {isShowRangePrice && (
        <>
          <div className="pb-2">
            <div className={"mt-2 flex items-center gap-2"}>
              <label className="relative flex-1 text-xs">
                <span className="absolute right-5 top-1/2 -translate-y-1/2 text-neutral_400 z-10">đ</span>
                <InputNumber
                  pattern="[0-9]*"
                  placeholder="Giá thấp nhất"
                  value={priceStart}
                  type="tel"
                  onKeyDown={(e) => {
                    if (e.key == "Enter") {
                      onSearch()
                    }
                  }}
                  onChange={(value) => {
                    setPriceStart(value)
                  }}
                  className=" text-xs w-full h-[32px] flex items-center placeholder:text-neutral_400 caret-primary rounded-xl leading-5  focus:outline-primary"
                />
              </label>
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
                      onSearch()
                    }
                  }}
                  onChange={(value) => {
                    setPriceEnd(value)
                  }}
                  className="  text-xs w-full h-[32px] flex items-center placeholder:text-neutral_400 caret-primary rounded-xl leading-5  focus:outline-primary"
                />
              </label>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="text"
              onClick={() => {
                onClearParams()
              }}
              title="Xóa bộ lọc"
              className="w-full"
            />
            <Button title="Xem kết quả" className="w-full" onClick={onSearch} />
          </div>
        </>
      )}
    </div>
  )
}
