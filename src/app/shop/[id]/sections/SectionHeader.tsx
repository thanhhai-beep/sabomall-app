"use client"

import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { faAngleLeft, faCartShopping } from "@fortawesome/pro-regular-svg-icons"
import { faCircleXmark } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import useQueryParams from "@/hook/useQueryParams"

export const SectionHeader = () => {
  const [keyword, setKeyword] = useState<string | undefined>(undefined)
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  const searchParams = useSearchParams()
  const { setQueryParams } = useQueryParams()

  useEffect(() => {
    setKeyword(searchParams.get("keyword") || "")
  }, [searchParams, setKeyword])

  const onSearch = () => {
    setQueryParams({
      ...Object.fromEntries(searchParams.entries()),
      keyword: keyword || undefined,
    })
    inputRef.current?.blur()
  }

  return (
    <div className="flex flex-col h-full pt-2">
      <div className={`h-10 w-full`}>
        <div className={"h-10 flex justify-between items-center gap-3 p-2"}>
          <div className={"w-6 h-6 flex justify-center items-center"}>
            <FontAwesomeIcon icon={faAngleLeft} className={"text-[19px] text-gray_900 font-light"} onClick={() => router.back()} />
          </div>
          <div className="relative flex-1">
            <input
              ref={inputRef}
              type="text"
              value={keyword}
              placeholder="Tìm kiếm trong shop này"
              className="h-8 px-4 w-full bg-neutral_300 rounded-xl border-none"
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && onSearch()}
            />
            {keyword && (
              <FontAwesomeIcon
                icon={faCircleXmark}
                className={"absolute right-2 top-2 text-gray_600"}
                onClick={() => {
                  setKeyword(undefined)
                  setQueryParams({
                    ...Object.fromEntries(searchParams.entries()),
                    keyword: undefined,
                  })
                }}
              />
            )}
          </div>
          <div className={"w-6 h-6 flex justify-center items-center"}>
            <Link href={"/cart"}>
              <FontAwesomeIcon icon={faCartShopping} className={" text-gray_900"} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
