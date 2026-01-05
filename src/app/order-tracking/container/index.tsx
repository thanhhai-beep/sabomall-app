"use client"

import { find, groupBy, isEmpty, last, uniqBy } from "lodash"
import queryString from "query-string"
import React, { useEffect, useState } from "react"
import { OrderInfoSection } from "@app/order-tracking/section/orderInfoSection"
import { OrderTrackingSection } from "@app/order-tracking/section/orderTrackingSection"
import { TitlePage } from "@component/TitlePage"
import { faAngleLeft } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useGetDetailOrderM1, useGetDetailOrderM1Milestones, useGetDetailOrderM1Package, useOrderStatusNameMapping } from "@hook/useOrder"

export const ContainerOrderTracking = () => {
  const urlQuery = queryString?.parse(window.location.search)
  const code = urlQuery["orderCode"] as string
  const statusNameMap = useOrderStatusNameMapping()
  const { data: detailOrderM1PackagesResponse } = useGetDetailOrderM1Package(code, !!code && code !== "")
  const [dataOrderTracking, setDataOrderTracking] = useState<any[]>([])
  const { data: detailOrderM1Response } = useGetDetailOrderM1(code, !!code && code !== "")
  const { data: detailOrderM1MilestonsResponse } = useGetDetailOrderM1Milestones(code, !!code && code !== "")
  const dataMilestons = detailOrderM1MilestonsResponse?.data
  const [dataStatusOrder, setDataStatusOrder] = useState<any[]>([])

  useEffect(() => {
    setDataStatusOrder((prevState) =>
      uniqBy(
        [...prevState, { code: "NEW", time: detailOrderM1Response?.data?.createdAt }].filter((el) => !isEmpty(el?.time)),
        code
      )
    )
  }, [code, detailOrderM1Response])

  useEffect(() => {
    if (!isEmpty(dataStatusOrder)) {
      // check thời điểm chờ xử lý trong milstone
      const waitForProcessing = find(dataMilestons as any, (item) => {
        return ["DEPOSITED", "ACCEPTED", "PURCHASING", "PROCESSING", "PENDING"].includes(item.status)
      })

      //check thời điểm chờ giao hàng
      const purchased = find(dataMilestons as any, { status: "PURCHASED" })

      // check thời điểm đang giao hàng in _milestones
      const merchantDelivering = find(dataMilestons as any, (item) => {
        return ["MERCHANT_DELIVERING", "PUTAWAY", "TRANSPORTING", "READY_FOR_DELIVERY", "DELIVERING", "DELIVERY_CANCELLED", "CMIA"].includes(item.status)
      })

      // check thời điểm đã giao hàn
      const delivered = find(dataMilestons as any, { status: "DELIVERED" })

      const newDataOrderStatus = [
        ...[dataStatusOrder[0]],
        { code: "DEPOSITED", time: waitForProcessing?.timestamp },
        { code: "PURCHASED", time: purchased?.timestamp },
        { code: "TRANSPORTING", time: merchantDelivering?.timestamp },
        { code: "DELIVERED", time: delivered?.timestamp },
      ].filter((el) => !isEmpty(el?.time))

      setDataStatusOrder(newDataOrderStatus)
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataMilestons, detailOrderM1Response])

  useEffect(() => {
    if (!isEmpty(detailOrderM1PackagesResponse?.data)) {
      const data: any = detailOrderM1PackagesResponse?.data
      const groupOrderTracking = Object.entries(groupBy(data, "trackingNumber")).map((el) => ({ code: el[0], packages: el[1] }))
      setDataOrderTracking(groupOrderTracking)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [detailOrderM1PackagesResponse])

  return (
    <div className="flex flex-col h-full w-screen bg-[#f6f6f6] min-h-screen">
      <TitlePage
        title={`Mã vận đơn (${dataOrderTracking?.length})`}
        leftIcon={<FontAwesomeIcon icon={faAngleLeft} className={"text-[19px] text-[#1A1A1A] font-light"} onClick={() => window.history.back()} />}
      />
      <div className={"mt-10 grid grid-cols-1 gap-2 "}>
        <OrderInfoSection
          orderCode={code}
          orderStatus={detailOrderM1Response?.data?.status}
          statusNameMap={statusNameMap}
          orderImage={detailOrderM1Response?.data?.image || "/icons/sku-default.png"}
          time={last(dataStatusOrder)?.time}
        />
        <OrderTrackingSection orderCode={code} ordersTracking={dataOrderTracking} />
      </div>
    </div>
  )
}
