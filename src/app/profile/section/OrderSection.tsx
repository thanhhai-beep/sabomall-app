import { get } from "lodash"
import Link from "next/link"
import React, { useCallback, useEffect, useMemo, useState } from "react"
import { faBoxOpenFull, faCircleDollarToSlot, faTruckClock, faTruckFast } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useGetCountOrderNewCanceledMutation, useGetOrderStatistic, useQueryGetOrderStatistic } from "@hook/useOrder"
import { IOrderM1Count, IOrderNewCount } from "@type/Order"

type IModule = {
  key: string
  icon: React.JSX.Element
  label: string
  link: string
  badges: number
}

const modules: IModule[] = [
  {
    key: "WAITING_PAYMENT",
    icon: <FontAwesomeIcon icon={faCircleDollarToSlot} />,
    label: "Chờ thanh toán",
    link: "/orders?statuses=NEW",
    badges: 0,
  },
  {
    key: "DEPOSITED",
    icon: <FontAwesomeIcon icon={faBoxOpenFull} />,
    label: "Chờ xử lý",
    link: "/orders?statuses=DEPOSITED%2CACCEPTED%2CPURCHASING%2CPROCESSING%2CPENDING",
    badges: 0,
  },
  {
    key: "WAITING_SHIPPING",
    icon: <FontAwesomeIcon icon={faTruckClock} />,
    label: "Chờ giao hàng",
    link: "/orders?statuses=PURCHASED",
    badges: 0,
  },
  {
    key: "SHIPPING",
    icon: <FontAwesomeIcon icon={faTruckFast} />,
    label: "Đang giao hàng",
    link: "/orders?statuses=MERCHANT_DELIVERING%2CPUTAWAY%2CTRANSPORTING%2CREADY_FOR_DELIVERY%2CDELIVERING%2CDELIVERY_CANCELLED%2CMIA",
    badges: 0,
  },
]

interface Props {
  logged?: boolean
}

export const OrderSection = (props: Props) => {
  const { logged } = props
  const getCountOrderNewCanceled = useGetCountOrderNewCanceledMutation({ status: "NEW" })
  const { data: orderStatisticResponse } = useQueryGetOrderStatistic(!!logged)
  const getOrderStatistic = useGetOrderStatistic()
  const [statistic, setStatistic] = useState<IOrderM1Count[]>([])
  const [countOrders, setCountOrders] = useState<IOrderNewCount>({ totalCount: 0 })

  const countOrderByStatus = useCallback(
    (array: any) => {
      const m1CountTemp = {
        initialize: 0,
        purcharse: 0,
        merchant_delivering: 0,
        delivered: 0,
      }
      array?.forEach((item: any) => {
        /* eslint-disable */
        if (item.status === "DEPOSITED" || item.status === "ACCEPTED" || item.status === "PURCHASING" || item.status === "PROCESSING")
          m1CountTemp.initialize = parseInt(item.total) + m1CountTemp.initialize
        if (item.status === "PURCHASED") m1CountTemp.purcharse = parseInt(item.total) + m1CountTemp.purcharse
        if (item.status === "MERCHANT_DELIVERING" || item.status === "PUTAWAY" || item.status === "TRANSPORTING" || item.status === "READY_FOR_DELIVERY" || item.status === "DELIVERING")
          m1CountTemp.merchant_delivering = parseInt(item.total) + m1CountTemp.merchant_delivering
        if (item.status === "DELIVERED") m1CountTemp.delivered = parseInt(item.total) + m1CountTemp.delivered
      })
      return m1CountTemp
    },
    [orderStatisticResponse?.data]
  )

  const transformModules = useMemo<IModule[]>((): IModule[] => {
    return modules.map((x) => {
      if (x.key === "WAITING_PAYMENT") {
        x.badges = get(countOrders, "totalCount") || 0
      } else if (x.key === "DEPOSITED") {
        x.badges = countOrderByStatus(orderStatisticResponse?.data)["initialize"] || 0
      } else if (x.key === "WAITING_SHIPPING") {
        x.badges = countOrderByStatus(orderStatisticResponse?.data)["purcharse"] || 0
      } else if (x.key === "SHIPPING") {
        x.badges = countOrderByStatus(orderStatisticResponse?.data)["merchant_delivering"] || 0
      }
      return x
    })
  }, [statistic, countOrders])

  useEffect(() => {
    if (logged) {
      getOrderStatistic.mutateAsync().then((response) => {
        setStatistic(response?.data || [])
      })

      getCountOrderNewCanceled.mutateAsync().then((response) => {
        setCountOrders(response?.data)
      })
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={"flex gap-4 justify-between mt-[16px]"}>
      {transformModules.map((x, i) => (
        <Link key={i} href={x.link} className={"text-gray_900 no-underline"} prefetch={false}>
          <div className={"flex flex-col items-center justify-center text-center relative"}>
            <div className={"bg-[#FFF2EE] h-[40px] w-[40px] flex items-center justify-center mb-[8px] text-primary rounded-[12px]"}>{x.icon}</div>
            <div className={"text-[10px]"}>{x.label}</div>
            {x.badges > 0 && (
              <span className={"bg-primary text-white text-center min-w-[16px] h-[16px] leading-[12px] text-[10px] p-[2px] rounded-full inline-block absolute right-[5px] top-[-10px]"}>
                {x.badges}
              </span>
            )}
          </div>
        </Link>
      ))}
    </div>
  )
}
