import { FC } from "react"
import { useCurrency } from "@/hook/currency"

type Props = {
  amount: number
}

const TotalAmountUnpaid: FC<Props> = ({ amount }) => {
  const { formatOriginCurrency, convertOriginToTargetCurrency } = useCurrency()

  return (
    <div className={"border-b pb-2 px-2 pt-2 bg-white fixed bottom-[55px] right-0 left-0 z-50 shadow-[0px_-3px_5px_0px_rgba(0,0,0,0.05)]"}>
      <div className="text-gray_900">Tổng tiền cần thanh toán cho các đơn hàng</div>
      <div className="mt-2">
        <span className="text-primary text-base font-medium">{formatOriginCurrency(amount).formattedAmount}</span>
        <span className="text-gray_600 text-xs ml-1">({convertOriginToTargetCurrency(amount)?.formattedAmount})</span>
      </div>
    </div>
  )
}

export default TotalAmountUnpaid
