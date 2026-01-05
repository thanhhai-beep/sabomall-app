"use client"

import { LoadingOrderTracking } from "./LoadingOrderTracking"
import { OrderTrackingInfo } from "./OrderTrackingInfo"
import { OrderTrackingList } from "./OrderTrackingList"
import { find, groupBy, isEmpty, last, uniqBy } from "lodash"
import { FC, useEffect, useState } from "react"
import { useGetDetailOrderM1, useGetDetailOrderM1Milestones, useOrderStatusNameMapping } from "@hook/useOrder"

type Props = {
  code: string
  detailOrderM1PackagesResponse: any
  isLoading: boolean
}

export const OrderTracking: FC<Props> = ({ code, detailOrderM1PackagesResponse, isLoading }) => {
  const statusNameMap = useOrderStatusNameMapping()
  // const { data: detailOrderM1PackagesResponse, isLoading } = useGetDetailOrderM1Package(code, !!code && code !== "")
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

  if (isLoading) {
    return <LoadingOrderTracking />
  }

  const renderOrderTrackingEmpty = () => (
    <div className={"mt-6 w-full flex flex-col justify-center items-center p-2 gap-y-6"}>
      <img src="/notTracking.png" className="w-[60px] h-[60px]" alt="" />
      <p className={"text-[12px] leading-5 text-gray_600 m-0"}>Đơn hàng chưa có thông tin vận chuyển</p>
    </div>
  )

  return (
    <>
      {!isEmpty(dataOrderTracking) ? (
        <div className={"grid grid-cols-1 gap-2 mt-2"}>
          <OrderTrackingInfo
            orderCode={code}
            orderStatus={detailOrderM1Response?.data?.status}
            statusNameMap={statusNameMap}
            orderImage={detailOrderM1Response?.data?.image || "/icons/sku-default.png"}
            time={last(dataStatusOrder)?.time}
          />
          <OrderTrackingList orderCode={code} ordersTracking={dataOrderTracking} />
        </div>
      ) : (
        renderOrderTrackingEmpty()
      )}
    </>
  )
}
