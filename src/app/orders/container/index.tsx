"use client"

import { Badge } from "antd"
import type { TabsProps } from "antd"
import { get } from "lodash"
import { useSearchParams } from "next/navigation"
import React, { useCallback, useEffect, useMemo, useState } from "react"
import styled from "styled-components"
import { OrderTabs } from "@app/orders/container/style"
import { ListNewOrderSection } from "@app/orders/section/ListNewOrderSection"
import { ListOrderM1Section } from "@app/orders/section/ListOrderM1Section"
import { BottomTab } from "@component/BottomTab"
import { TitlePage } from "@component/TitlePage"
import { useGetCountOrderNewCanceled, useGetListOrderM1Infinity, useQueryGetOrderStatistic } from "@hook/useOrder"
import useQueryParams from "@/component/Orders/useQueryParams"
import { IDataOrderInfinity } from "@/type/Order"

const initialData: IDataOrderInfinity = {
  pages: [
    {
      data: [],
      pageCount: 1,
      pageNumber: 1,
    },
  ],
  pageParams: {},
}

export const statusMapping: any = {
  new: ["NEW"],
  initialize: ["DEPOSITED", "ACCEPTED", "PURCHASING", "PROCESSING", "PENDING"],
  purcharse: ["PURCHASED"],
  transporting: [
    "MERCHANT_DELIVERING",
    "PUTAWAY",
    "TRANSPORTING",
    "READY_FOR_DELIVERY",
    "DELIVERING",
    "DELIVERY_CANCELLED",
    "MIA",
    // 'CANCELLED','OUT_OF_STOCK'
  ],
  delivered: ["DELIVERED"],
  refund: ["CANCELLED", "OUT_OF_STOCK"],
  canceled: ["CANCELED"],
}

interface Props {
  logged: boolean
}

const OrderListSection: React.FC<Props> = ({ logged }) => {
  const searchParams = useSearchParams()
  const { setQueryParams } = useQueryParams()
  const [currentTab, setCurrentTab] = useState("new")
  const { data: countOrders, refetch: refetchCount } = useGetCountOrderNewCanceled({ status: "NEW" })
  const [isActiveSearch, setIsActiveSearch] = useState<boolean>(false)
  const { data: orderStatisticResponse } = useQueryGetOrderStatistic()

  const searchQuery = useMemo(
    () => ({
      ...Object.fromEntries(searchParams.entries()),
      statuses: searchParams.get("statuses") || "NEW",
      size: parseInt(searchParams.get("size") || "4"),
      page: parseInt(searchParams.get("page") || "1") - 1,
      sort: "createdAt:desc",
    }),
    [searchParams]
  )
  const { data: dataM1 } = useGetListOrderM1Infinity(initialData, searchQuery)

  useEffect(() => {
    if (searchParams?.has("statuses")) {
      const stt = searchParams.get("statuses")
      const tempKey = Object.keys(statusMapping).find((key) => statusMapping[key].toString() === stt?.toString())
      if (tempKey) {
        setCurrentTab(tempKey)
      }
      if (stt?.includes("PUTAWAY")) setCurrentTab("transporting")
    } else setCurrentTab("new")
  }, [searchParams])

  const countOrderByStatus = useCallback(
    (array: any) => {
      const m1CountTemp = {
        initialize: 0,
        purcharse: 0,
        transporting: 0,
        delivered: 0,
      }
      array?.forEach((item: any) => {
        /* eslint-disable */
        if (item.status === "DEPOSITED" || item.status === "ACCEPTED" || item.status === "PURCHASING" || item.status === "PROCESSING")
          m1CountTemp.initialize = parseInt(item.total) + m1CountTemp.initialize
        if (item.status === "PURCHASED") m1CountTemp.purcharse = parseInt(item.total) + m1CountTemp.purcharse
        if (item.status === "MERCHANT_DELIVERING" || item.status === "PUTAWAY" || item.status === "TRANSPORTING" || item.status === "READY_FOR_DELIVERY" || item.status === "DELIVERING")
          m1CountTemp.transporting = parseInt(item.total) + m1CountTemp.transporting
        if (item.status === "DELIVERED") m1CountTemp.delivered = parseInt(item.total) + m1CountTemp.delivered
      })
      return m1CountTemp
    },
    [orderStatisticResponse?.data]
  )

  const onChange = (key: string) => {
    setCurrentTab(key)
    setIsActiveSearch(false)
    setQueryParams({ statuses: statusMapping[key], needPaid: undefined })
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const renderLabel = (title: string, count?: any) => (
    <div className={"text-[#B1B1B1]"}>
      {`${title} `} {Number(count) > 0 && <Badge style={{ minWidth: "1.25rem", backgroundColor: "#B1B1B1" }} className="mr-1 z-[900]" overflowCount={9999} count={count} />}
    </div>
  )

  const items: TabsProps["items"] = [
    {
      key: "new",
      label: renderLabel("Chờ thanh toán", get(countOrders, "data.totalCount")),
      children: <ListNewOrderSection currentTab={currentTab} refetchCount={refetchCount} />,
    },
    {
      key: "initialize",
      label: renderLabel("Chờ xử lý", countOrderByStatus(orderStatisticResponse?.data)["initialize"]),
      children: <ListOrderM1Section currentTab={currentTab} />,
    },
    {
      key: "purcharse",
      label: renderLabel("Chờ giao hàng", countOrderByStatus(orderStatisticResponse?.data)["purcharse"]),
      children: <ListOrderM1Section currentTab={currentTab} />,
    },
    {
      key: "transporting",
      label: renderLabel(
        "Đang giao hàng",
        searchParams.get("needPaid") === "true" && isActiveSearch && currentTab == "transporting" ? dataM1?.pages[0]?.totalCount : countOrderByStatus(orderStatisticResponse?.data)["transporting"]
      ),
      children: <ListOrderM1Section currentTab={currentTab} isActiveSearch={isActiveSearch} setIsActiveSearch={setIsActiveSearch} />,
    },
    {
      key: "delivered",
      label: renderLabel("Đã nhận hàng", countOrderByStatus(orderStatisticResponse?.data)["delivered"]),
      children: <ListOrderM1Section currentTab={currentTab} />,
    },
    {
      key: "refund",
      label: renderLabel("Đã hoàn tiền"),
      children: <ListOrderM1Section currentTab={currentTab} />,
    },
    {
      key: "canceled",
      label: renderLabel("Huỷ bỏ"),
      children: <ListNewOrderSection currentTab={currentTab} refetchCount={refetchCount} />,
    },
  ]

  return (
    <>
      <div className="order-list pb-[60px] z-0 relative">
        <TitlePage title={"Quản lý đơn hàng"} />
        <div className="relative mt-[40px] z-0 no-scrollbar">
          <OrderTabs
            className="bg-[#f6f6f6]"
            tabBarStyle={{ marginBottom: 0, height: "48px", position: "sticky", top: "40px", backgroundColor: "#f6f6f6", zIndex: "1000" }}
            activeKey={currentTab}
            items={items}
            onChange={onChange}
          />
        </div>
      </div>

      <BottomTab activeKey="orders" logged={logged} />
    </>
  )
}

export const StyledOrderList = styled(OrderListSection)`
  .order-list .ant-tabs-top > .ant-tabs-nav::before {
    border-bottom: none;
  }
`
