import React from "react"
import { useCurrency } from "@/hook/currency"

interface IProps {
  totalRefund: number
}

const TotalRefundSection = ({ totalRefund }: IProps) => {
  const { formatOriginCurrency, convertOriginToTargetCurrency } = useCurrency()
  return (
    <div className="bg-white w-full p-2">
      <p className={"text-gray_900 m-0 grow font-medium text-sm"}>Hoàn tiền</p>
      <div className="flex justify-between mt-2">
        <span className="text-gray_600 text-xs">Hoàn tiền khiếu nại</span>
        <p className={"m-0 text-xs text-green_900 leading-5 font-medium"}>
          {formatOriginCurrency(totalRefund)?.formattedAmount}
          <span className={"text-gray_600 ml-1 font-normal"}>( {convertOriginToTargetCurrency(totalRefund)?.formattedAmount})</span>
        </p>
      </div>
    </div>
  )
}

export default TotalRefundSection
