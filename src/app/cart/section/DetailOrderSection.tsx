import React, { FC } from "react"
import { Button } from "@/component/DesignSystem/Basic"
import { useCurrency } from "@/hook/currency"

type Props = {
  onSubmit: () => void
  totalSkuSelect: number
  totalPrice: number
  totalMerchantSelect: number
  totalMerchant: number
  totalSkuQuantitySelect: number
  errorQuantity: boolean
  isDisabled: boolean
  isSubmitting?: boolean
}

export const DetailOrderSection: FC<Props> = ({ onSubmit, totalSkuSelect, totalMerchantSelect, totalMerchant, totalPrice, totalSkuQuantitySelect, isSubmitting, isDisabled }) => {
  const { convertOriginToTargetCurrency, formatOriginCurrency } = useCurrency()

  return (
    <div className="mr-2">
      <div className="text-center font-medium text-base">Chi tiết đơn hàng</div>
      <div>
        <div className="flex flex-row justify-between mt-4">
          <div className="text-xs font-normal text-gray_600">Shop</div>
          <div className="text-xs font-normal text-gray_900">
            {totalMerchantSelect}/{totalMerchant}
          </div>
        </div>
        <div className="flex flex-row justify-between mt-3">
          <div className="text-xs font-normal text-gray_600">Thuộc tính</div>
          <div className="text-xs font-normal text-gray_900">{totalSkuSelect}</div>
        </div>
        <div className="flex flex-row justify-between mt-3">
          <div className="text-xs font-normal text-gray_600 ">Số lượng sản phẩm</div>
          <div className="text-xs font-normal text-gray_900">{totalSkuQuantitySelect}</div>
        </div>
        <div className="flex flex-row justify-between mt-3 items-center">
          <div className="text-xs font-normal text-gray_600 ">Tổng tiền</div>
          <span className="text-base font-normal text-primary">
            {formatOriginCurrency(totalPrice)?.formattedAmount} <span className="text-sm text-gray_600">({convertOriginToTargetCurrency(totalPrice)?.formattedAmount})</span>
          </span>
        </div>
      </div>
      <div className="mt-4">
        <Button
          onClick={() => {
            if (!isDisabled && !isSubmitting && totalSkuSelect > 0) {
              onSubmit()
            }
          }}
          disabled={isDisabled || isSubmitting || totalSkuSelect == 0}
          size="large"
          title="Mua ngay"
          className="w-full"
        />
      </div>
    </div>
  )
}
