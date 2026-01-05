"use client"

import CommentInput from "./CommentInput"
import CommentItem from "./CommentItem"
import { CommentListLoading, StyledInfiniteLoader } from "./styled/CommentStyledComponents"
import classNames from "classnames"
import { get } from "lodash"
import { useParams, usePathname } from "next/navigation"
import { useCallback, useEffect, useMemo, useState } from "react"
import { css } from "@emotion/css"
import { faComment } from "@fortawesome/pro-thin-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useOrderCommentQuery } from "@/hook/useOrder"
import { useGetTicketComments } from "@/hook/useTicketDetail"
import { CommentCriteria } from "@/type/Comment"

function CommentList() {
  const pathname = usePathname()
  const { code } = useParams()
  const [filter, setFilter] = useState<CommentCriteria>({ page: 0, size: 10 })
  const [data, setData] = useState<any[]>()

  const orderCommentQuery = useOrderCommentQuery(code as string, filter, !!code && pathname.startsWith("/orders"))

  const ticketCommentQuery = useGetTicketComments(code as string, filter, !!code && pathname.startsWith("/tickets"))

  const [clientHeight, setClientHeight] = useState<number>(48)

  useEffect(() => {
    if (orderCommentQuery?.data || ticketCommentQuery?.data) {
      const target: any = orderCommentQuery?.data?.data?.at(0) || ticketCommentQuery?.data?.data?.at(0)
      if (target && filter.page === 0) {
        setTimeout(() => {
          document.getElementById(target?.id)?.scrollIntoView()
        }, 100)
      }
    }
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, orderCommentQuery, ticketCommentQuery])

  const fetchListByPathnameConditions = useMemo(() => {
    let invoker = "orderDetail"
    if (pathname.startsWith("/tickets")) invoker = "ticketDetail"
    return invoker
  }, [pathname])

  useEffect(() => {
    const target: any = data?.at(-1)

    if (target && filter?.page > 0) {
      setTimeout(() => {
        document.getElementById(target?.id)?.scrollIntoView({ block: "end" })
      }, 100)
    }

    switch (fetchListByPathnameConditions) {
      case "orderDetail":
        if (orderCommentQuery && orderCommentQuery.data) {
          const temp = filter.page > 0 ? [...(data || []), ...orderCommentQuery.data.data] : [...orderCommentQuery.data.data]
          setData(temp)
        }
        break
      default:
        if (ticketCommentQuery && ticketCommentQuery.data) {
          const temp = filter.page > 0 ? [...(data || []), ...ticketCommentQuery.data.data] : [...ticketCommentQuery.data.data]
          setData(temp)
        }
    }
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchListByPathnameConditions, filter, ticketCommentQuery.data, orderCommentQuery.data])

  const hasMoreCondition = useMemo(() => {
    if (fetchListByPathnameConditions === "orderDetail") {
      return +get(orderCommentQuery.data, "headers.x-page-count") > +filter.page && +filter.size < +get(orderCommentQuery.data, "headers.x-total-count")
    }
    if (fetchListByPathnameConditions === "ticketDetail") {
      return +get(ticketCommentQuery.data, "headers.x-page-count") > +filter.page && +filter.size < +get(ticketCommentQuery.data, "headers.x-total-count")
    }
  }, [filter, orderCommentQuery, ticketCommentQuery, fetchListByPathnameConditions])

  const loadMoreData = useCallback(() => {
    if (orderCommentQuery.isFetching || !hasMoreCondition || ticketCommentQuery.isFetching) {
      return
    }
    const filterTemp = {
      ...filter,
      page: filter.page + 1,
    }
    setFilter(filterTemp)
  }, [orderCommentQuery, ticketCommentQuery, hasMoreCondition, filter])

  const handleScrollToNewest = useCallback((commentId: string | undefined) => {
    if (commentId)
      setTimeout(() => {
        document.getElementById(commentId)?.scrollIntoView({ block: "start" })
      }, 150)
  }, [])

  return (
    <>
      <div className={classNames("relative h-full")}>
        <div
          className={classNames(
            `relative px-2 py-2 overflow-y-auto flex flex-col w-full`,
            css({ height: `calc(100vh - ${fetchListByPathnameConditions === "orderDetail" ? clientHeight + 48 : clientHeight + 16}px)` })
          )}
          onScroll={(e: any) => {
            if (e.target?.scrollTop <= 0) {
              loadMoreData()
            }
          }}
        >
          {data && (orderCommentQuery.isLoading || ticketCommentQuery.isLoading) && <StyledInfiniteLoader />}
          <div className={classNames("flex flex-col-reverse flex-1 pb-10 justify-end")}>
            {(orderCommentQuery.isLoading || ticketCommentQuery.isLoading) && <CommentListLoading />}
            {(!orderCommentQuery.isLoading || !ticketCommentQuery.isLoading) && data && data.length > 0 && data.map((item, idx: number) => <CommentItem key={item.id + "_" + idx} item={item} />)}
          </div>
          {(!orderCommentQuery.isLoading || !ticketCommentQuery.isLoading) && data && data?.length === 0 && (
            <div className="flex flex-col items-center justify-center text-gray_200 absolute h-[93%] w-full">
              <span>
                <FontAwesomeIcon icon={faComment} className="text-[96px]" />
              </span>
              <span className="mt-4 text-gray_200 text-sm">Chưa có trao đổi nào!</span>
            </div>
          )}
        </div>

        <div className={classNames(`_comment-input`, `w-full fixed bottom-0 left-0 p-2 z-50 bg-white`, css({ boxShadow: `0px -1px 6px 0px rgba(16, 24, 40, 0.10)` }))}>
          <CommentInput
            setClientHeight={setClientHeight}
            refetch={() => {
              setFilter({ page: 0, size: 10 })
              // setHasMore(false)
              if (fetchListByPathnameConditions === "orderDetail") {
                orderCommentQuery.refetch().then((queryResult) => {
                  handleScrollToNewest(queryResult.data?.data?.at(0)?.id)
                })
              } else {
                ticketCommentQuery.refetch().then((queryResult) => {
                  handleScrollToNewest(queryResult.data?.data?.at(0)?.id)
                })
              }
            }}
          />
        </div>
      </div>
    </>
  )
}

export default CommentList
