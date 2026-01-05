import { isEmpty } from "lodash"
import React, { useState } from "react"
import { faAngleDown, faAngleUp } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

interface IProps {
  keywords: string[]
}

export const KeywordsSection = (props: IProps) => {
  const { keywords } = props
  const maxCharacterBreakUI = 10
  const [isShowMore, setShowMore] = useState(false)

  return (
    <div className="w-screen fixed top-[40px]">
      <div className="flex w-screen">
        <div className=" w-full flex flex-row overflow-x-auto no-scrollbar p-2 pr-0 bg-white">
          <a href={"#"} className="no-underline" key={"init"}>
            <div className=" pr-4 text-xs font-normal text-primary w-fit truncate leading-[20px]">Phổ biến</div>
          </a>
          {keywords?.map((e: string, i: number) => {
            return (
              <a href={`/search/offer-search?keyword=${e}`} className="no-underline" key={i}>
                <div className=" pr-4 text-xs font-normal text-gray-600 w-fit truncate leading-[20px]">{e}</div>
              </a>
            )
          })}
        </div>

        <div className="w-[36px] h-[36px] bg-white p-2 ">
          <FontAwesomeIcon icon={isShowMore ? faAngleUp : faAngleDown} className="text-[#1A1A1A] text-[19px] font-[300] leading-[19px]" onClick={() => setShowMore((prevState) => !prevState)} />
        </div>
      </div>

      {isShowMore && (
        <div className="w-full max-h-[240px] h-auto bg-white p-2 overflow-y-scroll">
          <div className="w-full h-auto gap-2 grid grid-cols-3">
            <div className="px-3 py-[6px] text-primary text-[12px] leading-5 text-center bg-[#FFEAE3] h-8 rounded-lg border-[1px] border-solid border-primary">Phổ biến</div>

            {keywords
              ?.filter((e: string) => !isEmpty(e))
              ?.map((e: string, i: number) => {
                const keyword = e?.length > maxCharacterBreakUI ? `${e?.slice(0, maxCharacterBreakUI)}...` : e
                return (
                  <a href={`/search/offer-search?keyword=${e}`} className="no-underline" key={i}>
                    <div className="px-3 py-[6px] text-[#5A5A5A] text-[12px] leading-5 text-center bg-[#F6F6F6] h-8 rounded-lg">{keyword}</div>
                  </a>
                )
              })}
          </div>
        </div>
      )}
    </div>
  )
}
