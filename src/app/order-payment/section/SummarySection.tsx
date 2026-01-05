import { useSearchParams } from "next/navigation"
import React from "react"

interface IProps {
  totalPayment: number
  orderTotalValue: number
  formatOriginCurrency: any
  convertOriginToTargetCurrency: any
}

export const SummarySection = (props: IProps) => {
  const { totalPayment, orderTotalValue, formatOriginCurrency, convertOriginToTargetCurrency } = props
  const searchParams = useSearchParams()

  return (
    <div className={"bg-white p-2 flex flex-col gap-2"}>
      <p className={"m-0 text-gray_900 text-[14px] font-[590]"}>Thông tin thanh toán</p>

      {searchParams?.get("status") !== "settlement" && (
        <div className={"flex justify-between items-center"}>
          <p className={"m-0 text-xs text-gray_600"}>Tổng cộng giá vốn:</p>
          <p className={"m-0 text-gray_900 text-xs font-[510] leading-[18px]"}>
            {formatOriginCurrency(orderTotalValue)?.formattedAmount}
            <span className={"m-0 text-gray_600 text-xs leading-[18px] ml-1 font-[400]"}>({convertOriginToTargetCurrency(orderTotalValue)?.formattedAmount})</span>
          </p>
        </div>
      )}

      <div className={"flex justify-between items-center"}>
        <p className={"m-0 text-xs text-gray_900 leading-5"}>{searchParams?.get("status") === "settlement" ? "Số tiền phải thanh toán" : "Cần thanh toán trước"}:</p>
        <div className={"flex items-center "}>
          <p className={"m-0 text-primary text-base font-[700] leading-[22px]"}>{formatOriginCurrency(totalPayment)?.formattedAmount}</p>
          <p className={"m-0 text-gray_600 text-xs leading-[18px] ml-1 font-normal"}>({convertOriginToTargetCurrency(totalPayment)?.formattedAmount})</p>
        </div>
      </div>
    </div>
  )
}
