import { Spin } from "antd"
import React, { ChangeEvent, FC, useState } from "react"
import { Button } from "@/component/DesignSystem/Basic"
import { InputText } from "@/component/DesignSystem/Basic/InputText"
import { useCheckCoupon } from "@/hook/draft-order/useCheckCoupon"

interface ISearchBoxProps {
  onApplyCoupon?: (cp: string) => void
  onResetCoupon?: () => void
}

const SearchBox: FC<ISearchBoxProps> = ({ onApplyCoupon, onResetCoupon }) => {
  const [coupon, setCoupon] = useState("")
  const [errorCoupon, setErrorCoupon] = useState("")
  const { mutate: onCheckCoupon, isPending: isPendingCheckCoupon } = useCheckCoupon()

  const handleCheckCoupon = (cp?: string) => {
    if (!cp) return
    onCheckCoupon(
      { code: cp },
      {
        onSuccess: (data) => {
          onApplyCoupon?.(data?.code)
          setErrorCoupon("")
        },
        onError: (error: any) => {
          setErrorCoupon(error?.response?.data?.title === "coupon_apply_limit_time" ? "Vui lòng thử lại sau 60 phút" : "Mã không hợp lệ")
        },
      }
    )
  }
  const onChangeCouponInput = (e: ChangeEvent<HTMLInputElement>) => {
    setCoupon(e.target.value)
    if (onResetCoupon) onResetCoupon()
    if (e.target.value === "") {
      setErrorCoupon("")
    }
  }
  return (
    <div className="bg-white px-2 py-3">
      <div className="text-gray_900 mb-1 font-medium text-sm">Mã giảm giá</div>
      <div className="flex items-center gap-1">
        <InputText
          placeholder="Nhập mã giảm giá SaboMall"
          className="caret-primary"
          allowClear
          value={coupon}
          onChange={onChangeCouponInput}
          onPressEnter={() => handleCheckCoupon(coupon)}
          disabled={isPendingCheckCoupon}
          autoFocus
        />
        <Spin spinning={isPendingCheckCoupon}>
          <Button title="Áp dụng" type="primary" className="h-[36px]" onClick={() => handleCheckCoupon(coupon)} disabled={!coupon} />
        </Spin>
      </div>
      {coupon && errorCoupon && <div className="text-red_800 mt-1 text-xs mb-4">{errorCoupon}</div>}
    </div>
  )
}

export default SearchBox
