"use client"

import classNames from "classnames"
import { MouseEvent } from "react"
import { faCircleInfo } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { ISellerInfo } from "@/type/ProductDetail"
import { SELLER_CODE } from "@/util/constant"

type Props = {
  data: ISellerInfo
  className: string
  onClick?: (e: MouseEvent<HTMLElement>) => void
}

export const sellerInfoTextColor: { [key: string]: any } = {
  [SELLER_CODE.SUPER_FACTORY]: {
    textColor: "text-[#470CDC]",
    icon: "/icons/super_factory.png",
    bgColor: "bg-[#E3D8FF]",
  },
  [SELLER_CODE.POWERFUL_MERCHANTS]: {
    textColor: "text-[#FF001B]",
    icon: "/icons/powerful_merchants.png",
    bgColor: "bg-[#FFE0E3]",
  },

  [SELLER_CODE.TP_MEMBER]: {
    textColor: "text-[#FF6C00]",
    icon: "/icons/tp_member.png",
    bgColor: "bg-[#FFE7D5]",
  },
}

export const SellerInfo = ({ data, className, ...props }: Props) => {
  return (
    <>
      <div className={classNames("w-fit px-2 py-1 rounded-br-lg flex font-medium items-center text-[10px] rounded-ss-[7px]", sellerInfoTextColor[data.code].bgColor, className)} {...props}>
        {/* {sellerInfoTextColor[data.code].icon} */}
        <img src={sellerInfoTextColor[data.code].icon} alt={data.name} className="w-3 h-3" />
        <div className={`mx-[6px] ${sellerInfoTextColor[data.code].textColor}`}>{data.name}</div>
        <FontAwesomeIcon icon={faCircleInfo} className={classNames(sellerInfoTextColor[data.code].textColor)} />
      </div>
    </>
  )
}
