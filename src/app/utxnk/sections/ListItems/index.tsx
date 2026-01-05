import { first, isEmpty, sumBy } from "lodash"
import { SKU_DEFAULT } from "public/cart"
import React, { useMemo } from "react"
import { faXmark } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCurrency } from "@/hook/currency"
import { IMainDaum, IVariantProperty } from "@/type/Utxnk"
import { vnFormatter } from "@/util/Currency"

interface Props {
  orderItems: any[]
}

export const ListItemsUtxnk: React.FC<Props> = ({ orderItems }) => {
  const { formatOriginCurrency, rateValue } = useCurrency()

  const totalPrice = useMemo(() => (!isEmpty(orderItems) ? sumBy(orderItems, (item: IMainDaum) => Number(item?.quantity) * Number(item?.price)) : 0), [orderItems])

  return (
    <div className="p-2 bg-white relative">
      <div className=" text-xs text-gray_600 mx-2 mt-2">Người bán từ 1688</div>
      {orderItems?.map((e) => {
        return (
          <div className="flex flex-row gap-2 mx-2 mt-2" key={e.id}>
            <img src={first(e?.productImgs) ?? SKU_DEFAULT} className="w-[64px] h-[64px] rounded-xl" />
            <div className="flex flex-col gap-1">
              <div className="text-sm text-gray_900">{e?.productName}</div>
              <div className="flex flex-row justify-between items-center">
                <div className="flex flex-col gap-y-1">
                  <div className="">
                    {e?.variantProperties.map((e: IVariantProperty) => (
                      <div className="text-[10px] text-gray_600" key={e?.value}>
                        {e.name === "Phân loại" ? "Phân loại" : `${e?.name}: ${e?.value ? e?.value : ""}`}
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-primary">
                    {formatOriginCurrency(e?.price).formattedAmount} <span className="text-xs text-gray_600">({vnFormatter(e?.price * Number(rateValue))})</span>
                  </div>
                </div>
                <div className="text-xs text-gray_900 gap-[2px]">
                  <FontAwesomeIcon icon={faXmark} className="text-[10px]" />
                  {e.quantity}
                </div>
              </div>
            </div>
          </div>
        )
      })}
      <div className="mt-4 pt-4 border-0 border-t border-dashed border-neutral_300 flex justify-end items-center">
        <div className="text-sm text-gray_900">Tổng tiền hàng:</div>
        <div className="flex items-center ml-1 justify-start">
          <span className="text-sm text-primary font-bold">{formatOriginCurrency(totalPrice)?.formattedAmount}</span>
          <span className="text-xs text-gray_600 font-normal ml-1">{vnFormatter(totalPrice * Number(rateValue))}</span>
        </div>
      </div>
    </div>
  )
}
