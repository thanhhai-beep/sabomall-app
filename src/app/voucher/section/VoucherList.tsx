import { Voucher } from "./Voucher"
import dayjs from "dayjs"
import { toNumber } from "lodash"
import React from "react"
import { TCouponCode } from "@/type/Coupon"

interface IVoucherListProps {
  data: TCouponCode[]
  onSelectCouponCb?: (value: string) => void
  couponSelected: string
}

const VoucherList: React.FC<IVoucherListProps> = ({ data, onSelectCouponCb, couponSelected }) => {
  const onSelectCoupon = (cp: string) => {
    onSelectCouponCb?.(cp)
  }

  return data.map((i) => (
    <Voucher
      key={i.code}
      title={i.title}
      description={i.description}
      onClick={onSelectCoupon}
      code={i?.code}
      active={i?.code === couponSelected}
      disabled={toNumber(i?.remaining) < 1}
      validTo={dayjs(i.validTo).format("HH:mm DD/MM/YYYY")}
    />
  ))
}

export default VoucherList
