"use client"

import { useCookies } from "next-client-cookies"
import queryString from "query-string"
import { useEffect, useState } from "react"
import React from "react"
import { faTrashCan } from "@fortawesome/pro-light-svg-icons"
import { faClose } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

export const HistoryHeaderSection = ({ histories, setHistories }: { histories: string[]; setHistories: (str: string[]) => void }) => {
  const cookies = useCookies()
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return <></>
  if (histories.length == 0) return <></>
  return (
    <div className="px-2 mt-[60px] bg-white m-2 p-2 rounded-xl">
      <div className="flex flex-row justify-between w-full">
        <div className="text-gray900 text-sm font-semibold">Lịch sử tìm kiếm</div>
        <FontAwesomeIcon
          icon={faTrashCan}
          onClick={() => {
            // setHistorySearch([])
            // setAllHistory([])
            cookies.remove("historySearch")
            setHistories([])
          }}
          className="text-gray_200 pt-[1px] w-5 h-5"
        />
      </div>
      <div className="flex flex-wrap">
        {histories.map((history: string) => {
          return (
            <div
              key={history}
              onClick={(e) => {
                e.preventDefault()
                // router.push("/search/offer-search?keyword=" + history)
                window.location.href = "/search/offer-search?" + queryString.stringify({ keyword: history })
                // cookies.set("keyword", history)
              }}
              className="bg-gray_50 pl-3 py-1 rounded-lg flex flex-row mr-2 mt-1 max-w-[calc(100vw-30px)]"
            >
              <div className="text-[12px] text-gray_700 font-normal line-clamp-1">{history}</div>
              <FontAwesomeIcon
                onClick={(e) => {
                  e.stopPropagation()
                  // let newArray = _.take(
                  //   allHistory.filter((f: string) => f != history),
                  //   10
                  // )

                  cookies.set("historySearch", JSON.stringify(histories.filter((f: string) => f != history)), { domain: ".sabomall.com", path: "/", sameSite: "None", secure: true })
                  setHistories(histories.filter((f: string) => f != history))
                }}
                icon={faClose}
                className="text-gray_200 pt-[1px] w-[14px] h-[14px] ml-1 pr-2"
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}
