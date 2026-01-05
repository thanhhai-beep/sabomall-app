import { Image } from "antd"
import moment from "moment/moment"
import Link from "next/link"
import React from "react"
import { faCircleExclamation } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { IMarketplace } from "@/type/Order"

interface IProps {
  orderCode: string
  orderStatus: string
  orderImage: string
  time: string
  statusNameMap: any
  marketplace: IMarketplace
}

export const OrderBlock = (props: IProps) => {
  return (
    <div className={"flex justify-between w-full"}>
      <div className="flex items-center">
        <div className="w-[64px] h-[64px] rounded-xl relative aspect-square mx-2 overflow-hidden">
          <Image src={props?.orderImage} className={"object-contain rounded w-full h-full"} alt={`${props?.orderCode}`} />
        </div>

        <div className={"flex flex-col justify-start items-start h-full"}>
          <div className={"text-gray_900 text-sm m-0 mb-0.5 flex items-center"}>
            {`Mã đơn: ${props?.orderCode}`}
            <div className="border-solid border-mecury-200 ml-2.5 mr-2.5 mt-1 border-l h-4 relative"></div>
            <div className="">
              <img className="float-left object-contain mix-blend-multiply rounded-md" width={48} height={32} src={`/marketplaces/${props.marketplace?.code}.svg`} alt="" />
            </div>
          </div>
          <p className={"text-primary text-xs leading-[18px] m-0 mb-[6px]"}>{props?.statusNameMap ? props?.statusNameMap[props?.orderStatus] : ""}</p>
          <p className={"text-gray_600 text-xs leading-[18px] m-0"}>{moment(props?.time).format("YYYY-MM-DD HH:mm:ss")}</p>
        </div>
      </div>
      <div>
        <Link
          onClick={(e) => {
            e.stopPropagation()
          }}
          href={`/tickets/create?orderCode=${props.orderCode}`}
          className="text-xs text-gray_700 active:bg-none hover:text-primary underline cursor-pointer p-2"
        >
          <FontAwesomeIcon icon={faCircleExclamation} className="text-gray_300 text-base" />
        </Link>
      </div>
    </div>
  )
}
