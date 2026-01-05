import { FormDeclareGeneral } from "./FormDeclareGeneral"
import { Divider } from "antd"
import { first } from "lodash"
import { SKU_DEFAULT } from "public/cart"
import React from "react"
import { faXmark } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Button } from "@/component/DesignSystem/Basic"
import { useCurrency } from "@/hook/currency"
import { IFormDataUtxnk } from "@/type/Utxnk"
import { vnFormatter } from "@/util/Currency"

interface Props {
  orderItems: IFormDataUtxnk[]
  formRefGeneral: any
  setCurrentSetupData: (data: IFormDataUtxnk) => void
  setIsSetupDeclare: (data: boolean) => void
}

export const ListDeclaration: React.FC<Props> = ({ orderItems, formRefGeneral, setCurrentSetupData, setIsSetupDeclare }) => {
  const { formatOriginCurrency, rateValue } = useCurrency()

  return (
    <div className="mt-2 p-2 bg-white relative">
      <div className="text-sm text-gray_900 font-semibold">Phiếu kê khai thông tin hàng hoá UTXNK</div>
      <FormDeclareGeneral formRef={formRefGeneral} />
      <Divider className="m-0 my-4" />
      <div className="grid gap-y-2">
        {orderItems?.map((e, index) => {
          return (
            <div className="flex flex-row gap-2 p-2 border border-neutral_300 rounded-lg " key={index}>
              <img src={first(e?.productImgs) ?? SKU_DEFAULT} className="w-[64px] h-[64px] rounded-xl" />
              <div className="flex flex-col gap-1">
                <div className="text-sm text-gray_900">{e?.productName}</div>
                <div className="flex flex-row justify-between items-center">
                  <div className="flex flex-col gap-y-1">
                    <div className="text-sm text-primary">
                      {formatOriginCurrency(e?.price).formattedAmount} <span className="text-xs text-gray_600">({vnFormatter(Number(e?.price) * Number(rateValue))})</span>
                    </div>
                  </div>
                  <div className="text-xs text-gray_900 gap-[2px]">
                    <FontAwesomeIcon icon={faXmark} className="text-[10px]" />
                    {e.quantity}
                  </div>
                </div>
                <div className="flex justify-end mt-2">
                  <Button
                    variant="primary"
                    title="Kê khai hàng hoá"
                    className="py-1.5 px-4 rounded-xl"
                    onClick={() => {
                      setCurrentSetupData(e)
                      setIsSetupDeclare(true)
                    }}
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
