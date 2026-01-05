"use client"

import { Radio } from "antd"
import classNames from "classnames"
import { FC } from "react"

type Props = {
  active?: boolean
  disabled?: boolean
  onClick?: (active: boolean) => void
  title?: string
  description?: string
}

export const TicketCoupon: FC<Props> = ({ active, onClick, title, description }) => {
  return (
    <div className="relative w-[317px] h-[68px] cursor-pointer" onClick={() => onClick?.(!active)}>
      {active ? (
        <img src="/cart/ticket-coupon-active.svg" alt="" className="absolute top-0 left-0 w-full h-full object-contain" />
      ) : (
        <img src="/cart/ticket-coupon.svg" alt="" className="absolute top-0 left-0 w-full h-full object-contain" />
      )}
      <div className="z-50 relative flex items-center justify-between h-full px-6 py-3">
        <div className="flex items-center h-full">
          <img src="/logo-sabomall-short.svg" alt="" />
          <div className="h-full border-l border-dashed border-l-[#66666633] mx-3" />
          <div>
            <div className={classNames("font-medium text-[11px] line-clamp-2", active ? " text-primary" : "text-gray_900")}>{title}</div>
            <div className="text-xs line-clamp-2 text-gray_900">{description}</div>
          </div>
        </div>
        <Radio checked={active} />
      </div>
    </div>
  )
}
