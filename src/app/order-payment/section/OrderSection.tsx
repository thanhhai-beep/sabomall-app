import { Image } from "antd"
import { useSearchParams } from "next/navigation"
import React, { useMemo } from "react"
import { OrderView } from "@type/Order"

interface IProps {
  className?: string
  order: OrderView
  formatOriginCurrency: any
  convertOriginToTargetCurrency: any
  totalInventoryValue?: number
  totalPaymentThisTime?: number
}

export const OrderSection = (props: IProps) => {
  const { className, order, formatOriginCurrency, convertOriginToTargetCurrency } = props
  const params = useSearchParams()

  const renderOrderItem = useMemo(() => {
    if (params?.get("status") == "settlement") {
      return (
        <div className={`bg-white px-2 py-3 ${className}`}>
          <div className={"flex flex-col gap-2"}>
            <div className={"flex items-center"}>
              <div className="w-[64px] h-[64px] rounded-xl relative aspect-square ">
                <Image src={order?.image} className={"object-contain rounded w-full h-full"} alt={`${order?.code}`} />
              </div>

              <div className={"flex flex-col justify-start items-start h-full ml-2"}>
                <p className={"text-gray_900 text-sm m-0 mb-1"}>{`Mã đơn: ${order?.code}`}</p>
                <div className={"flex justify-center items-center"}>
                  <p className={"text-gray_600 text-xs leading-[18px] m-0 mb-0.5"}>Số lượng:</p>
                  <span className={"ml-1 text-primary text-sm leading-5"}>{`${order?.orderedQuantity} sản phẩm`}</span>
                </div>
              </div>
            </div>

            <div className={"flex justify-between items-center"}>
              <p className={"m-0 text-xs text-gray_600"}>Giá vốn</p>
              <p className={"m-0 text-gray_900 text-xs font-[510] leading-[18px]"}>
                {formatOriginCurrency(order?.grandTotal)?.formattedAmount}
                <span className={"m-0 text-gray_600 text-xs leading-[18px] ml-1 font-[400]"}>({convertOriginToTargetCurrency(order?.grandTotal)?.formattedAmount})</span>
              </p>
            </div>

            <div className={"flex justify-between items-center"}>
              <p className={"m-0 text-xs text-gray_600"}>Đã thanh toán </p>
              <p className={"m-0 text-green_900 text-xs font-[510] leading-[18px]"}>
                {formatOriginCurrency(order?.totalPaid)?.formattedAmount}
                <span className={"m-0 text-gray_600 text-xs leading-[18px] ml-1 font-[400]"}>({convertOriginToTargetCurrency(order?.totalPaid)?.formattedAmount})</span>
              </p>
            </div>

            <div className={"flex justify-between items-center"}>
              <p className={"m-0 text-xs text-gray_600"}>Thanh toán nốt</p>
              <p className={"m-0 text-primary text-xs font-[510] leading-[18px]"}>
                {formatOriginCurrency(order?.totalUnpaid)?.formattedAmount}
                <span className={"m-0 text-gray_600 text-xs leading-[18px] ml-1 font-[400]"}>({convertOriginToTargetCurrency(order?.totalPaid)?.formattedAmount})</span>
              </p>
            </div>
          </div>
        </div>
      )
    } else {
      return (
        <div className={`bg-white px-2 py-3 ${className}`}>
          <div className={"flex flex-col gap-2"}>
            <div className={"flex items-center"}>
              <div className="w-16 h-16 rounded-xl relative aspect-square">
                <Image src={order?.avatar || order?.image} className={"object-contain rounded w-full h-full"} alt={`${order?.code}`} />
              </div>

              <div className={"flex flex-col justify-start items-start h-full ml-2"}>
                <p className={"text-gray_900 text-sm m-0 mb-1"}>{`Mã đơn: ${order?.code}`}</p>
                <div className={"flex justify-center items-center"}>
                  <p className={"text-gray_600 text-xs leading-[18px] m-0 mb-0.5"}>Số lượng:</p>
                  <span className={"ml-1 text-primary text-sm leading-5"}>{`${order?.totalQuantity} sản phẩm`}</span>
                </div>
              </div>
            </div>

            <div className={"flex justify-between items-center"}>
              <p className={"m-0 text-xs text-gray_600"}>Giá vốn</p>
              <p className={"m-0 text-gray_900 text-xs font-[510] leading-[18px]"}>
                {formatOriginCurrency(props?.totalInventoryValue)?.formattedAmount}
                <span className={"m-0 text-gray_600 text-xs leading-[18px] ml-1 font-[400]"}>({convertOriginToTargetCurrency(props?.totalInventoryValue)?.formattedAmount})</span>
              </p>
            </div>

            <div className={"flex justify-between items-center"}>
              <p className={"m-0 text-xs text-gray_600"}>Thanh toán trước </p>
              <p className={"m-0 text-primary text-xs font-[510] leading-[18px]"}>
                {formatOriginCurrency(props?.totalPaymentThisTime)?.formattedAmount}
                <span className={"m-0 text-gray_600 text-xs leading-[18px] ml-1 font-[400]"}>({convertOriginToTargetCurrency(props?.totalPaymentThisTime)?.formattedAmount})</span>
              </p>
            </div>
          </div>
        </div>
      )
    }
  }, [order, props.totalInventoryValue, props.totalPaymentThisTime, params, formatOriginCurrency, convertOriginToTargetCurrency, className])

  return <>{renderOrderItem}</>
}
