"use client"

import { FilterTicketSection } from "../section/FilterSection"
import { ListDataSection } from "../section/ListDataSection"
import { styledTag } from "./style"
import { Skeleton } from "antd"
import { cloneDeep, first, flattenDeep, isEmpty } from "lodash"
import { useSearchParams } from "next/navigation"
import React, { useEffect, useMemo, useState } from "react"
import { faFilter } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { TitlePage } from "@/component/TitlePage"
import useQueryParams from "@/hook/useQueryParams"
import { useGetListTicketInfinity, useGetSolutionTicket, useGetStatusTicket } from "@/hook/useTicket"
import { StatusTicket, TicketQueryAll } from "@/type/Ticket"

export const ListTicketsSection: React.FC = () => {
  const [isShowDrawer, setIsShowDrawer] = useState<boolean>(false)
  const searchParams = useSearchParams()
  const { setQueryParams } = useQueryParams<TicketQueryAll>()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const searchQuery = useMemo(
    () =>
      !isEmpty(searchParams)
        ? Object.fromEntries(searchParams.entries())
        : {
            page: 0,
            size: 4,
            publicStates: "",
            code: "",
            relatedOrder: "",
            solutionCode: "",
            createdAtFrom: "",
            createdAtTo: "",
          },
    [searchParams]
  )

  const { data: statuses, isLoading: loadingStatus } = useGetStatusTicket()
  const { data: solutions } = useGetSolutionTicket()
  const { data, fetchNextPage, isLoading, isFetching } = useGetListTicketInfinity(searchQuery)

  const tickets = useMemo(() => flattenDeep(data?.pages.map((e) => e.data!)), [data?.pages])

  useEffect(() => {
    if (!isEmpty(data?.pages) && (data?.pages || [])?.length > 1) {
      const scrollHeight = document.documentElement.scrollHeight
      window.scrollTo({ top: scrollHeight / 2, behavior: "smooth" })
    }
  }, [data])

  const totalTickets = useMemo(() => first(data?.pages)?.totalCount, [data?.pages])

  const loadMoreData = async () => {
    if (isLoading || isFetching) {
      return
    }
    await fetchNextPage()
  }

  const isSearching = useMemo(
    () => !!searchQuery?.publicStates || !!searchQuery?.code || !!searchQuery?.relatedOrder || !!searchQuery?.solutionCode || !!searchQuery?.createdAtFrom || !!searchQuery?.createdAtTo,
    [searchQuery]
  )

  const filteredStatusesByOrder = useMemo(() => {
    const statusesCloned = cloneDeep(statuses?.data) || []
    const progressingEleIdx = statusesCloned.findIndex((status) => status.code === "PROCESSING")
    if (progressingEleIdx === -1) return
    const needSwap = statusesCloned[progressingEleIdx]
    for (let i = progressingEleIdx; i > 0; i--) {
      statusesCloned[i] = statusesCloned[i - 1]
    }
    statusesCloned[0] = needSwap
    return statusesCloned
  }, [statuses])

  return (
    <>
      <div id="scrollableDiv" className={`pb-[60px] bg-gray_50 ${isShowDrawer || isEmpty(tickets) ? "relative overflow-hidden h-screen" : "overflow-auto h-screen z-0 relative"}`}>
        <TitlePage title={"Danh sách khiếu nại"} />
        <div className={`${isEmpty(tickets) ? "relative" : "fixed z-20"} w-screen top-10 bg-gray_50 px-2 pb-2`}>
          {!loadingStatus && !isEmpty(statuses) ? (
            <div className="relative flex">
              <div className="flex flex-nowrap gap-2 overflow-auto no-scrollbar">
                {filteredStatusesByOrder?.map((item: StatusTicket) => (
                  <div
                    onClick={() => {
                      let newStatus = []
                      const publicStates = searchQuery?.publicStates?.split(",") || []
                      if (publicStates?.includes(item?.code)) {
                        newStatus = publicStates?.filter((iFil: string) => iFil !== item?.code)
                      } else {
                        newStatus = [...(publicStates || []), item?.code]
                      }
                      setQueryParams({
                        ...searchQuery,
                        publicStates: newStatus?.join(","),
                      })
                    }}
                    key={item?.code}
                    className={styledTag(searchQuery?.publicStates?.includes(item?.code))}
                  >
                    {item?.name}
                  </div>
                ))}
              </div>
              <div className="h-[24px] w-[24px] ml-2">
                <FontAwesomeIcon
                  onClick={() => setIsShowDrawer((old) => !old)}
                  icon={faFilter}
                  className={`text-xl text-gray_600 cursor-pointer ${isShowDrawer || isSearching ? "text-primary" : ""}`}
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-x-2">{Array.from({ length: 4 })?.map((item, index) => <Skeleton.Button key={index} className="col-span-1 w-full h-[18px] rounded-lg " active />)}</div>
          )}
        </div>
        <ListDataSection loadMoreData={loadMoreData} totalTicket={totalTickets || 0} listClaim={tickets} loading={isLoading || isFetching} isSearch={isSearching} />

        <FilterTicketSection
          isShowDrawer={isShowDrawer}
          onClose={() => {
            setIsShowDrawer(false)
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          solutions={solutions?.data || []}
          statuses={filteredStatusesByOrder || []}
        />
      </div>
    </>
  )
}
