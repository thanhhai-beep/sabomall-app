import { faXmark } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCurrency } from "@/hook/currency"
import { feeNameMapping, useGetFees } from "@/hook/draft-order/useGetFees"
import { OrderView } from "@/type/Order"
import { vnFormatter } from "@/util/Currency"

export const Fees = ({ order, setOpen }: { order: OrderView; setOpen: any }) => {
  const { totalFees, fees } = useGetFees(order.m1OrderInfo)
  const { formatOriginCurrency, rateValue } = useCurrency()

  return (
    <div>
      <div className="w-full flex relative">
        <div className="font-semibold text-base mx-auto w-fit">Chi tiết phí dịch vụ</div>
        <FontAwesomeIcon onClick={() => setOpen(false)} className=" absolute top-0 bottom-0 my-auto  right-0 text-[20px] text-gray_300" icon={faXmark} />
      </div>

      <div className="flex flex-col gap-[10px] mt-4">
        {fees.map((e) => {
          return (
            <div key={e.type} className="flex flex-row justify-between">
              <div className="text-xs text-gray_600">{feeNameMapping[e.type]}:</div>
              <div className="text-xs font-medium">
                {e.provisionalAmount == null ? "--" : formatOriginCurrency(e.provisionalAmount as number).formattedAmount}{" "}
                <span className="font-normal text-gray_600">({vnFormatter((e.provisionalAmount ?? 0) * Number(rateValue))})</span>
              </div>
            </div>
          )
        })}
        <div className="flex flex-row justify-between border-dashed border-t pt-2 border-neutral_300">
          <div className="text-sm text-gray_900 font-medium">Phí dịch vụ:</div>
          <div className="text-sm font-semibold  text-primary">
            {formatOriginCurrency(totalFees as number).formattedAmount} <span className="font-normal text-gray_600">({vnFormatter((totalFees ?? 0) * Number(rateValue))})</span>
          </div>
        </div>
      </div>
      <button onClick={() => setOpen(false)} className="text-sm text-white rounded-lg bg-primary w-full h-[38px] mt-4">
        Xác nhận
      </button>
    </div>
  )
}
