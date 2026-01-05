"use client"

import { HistoryHeaderSection } from "../section/HistorySearchSection"
import { SearchHeaderSection } from "../section/SearchHeaderSection"
import { useCookies } from "next-client-cookies"
import React, { FC, useEffect, useState } from "react"

type Props = {
  serverGetUrl: (str: string) => Promise<any>
  logged?: boolean
}

export const SearchContainer: FC<Props> = ({ serverGetUrl, logged }) => {
  const [histories, setHistories] = useState<string[]>([])
  const cookies = useCookies()
  useEffect(() => {
    const h = JSON.parse(cookies?.get("historySearch") || "[]")
    if (h) {
      setHistories(h)
    }
  }, [cookies])
  return (
    <div className=" h-screen overflow-y-auto flex flex-col overscroll-y-none bg-gradient-to-b from-[#F1F1F3] via-[#ECECED] to-[#F1F1F3]">
      <SearchHeaderSection histories={histories} serverGetUrl={serverGetUrl} logged={logged} />
      <HistoryHeaderSection histories={histories} setHistories={setHistories} />
    </div>
  )
}
