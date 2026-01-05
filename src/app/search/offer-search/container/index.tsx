"use client"

import { SearchHeaderSection } from "../../section/SearchHeaderSection"
import { SearchResultSection } from "./../season/SearchResultSection"
import React, { FC, useEffect } from "react"

type Props = {
  isLogged?: boolean
  serverGetUrl: (str: string) => Promise<any>
}

export const OfferSearchContainer: FC<Props> = ({ isLogged, serverGetUrl }) => {
  useEffect(() => {
    // @ts-ignore: Add google analytics
    if (typeof window["gtag"] === "function") {
      // @ts-ignore: Add google analytics
      window["gtag"]("event", "view_search_result", {
        platform: "mini_web",
        data: "keyword",
      })
    }
  }, [])
  
  return (
    <div className="bg-[#e4f4eb]">
      <SearchHeaderSection serverGetUrl={serverGetUrl} />
      <SearchResultSection isLogged={isLogged} />
    </div>
  )
}
