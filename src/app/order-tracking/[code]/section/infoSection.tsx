import { find } from "lodash"
import React from "react"

interface IProps {
  code: any
  dataOrderTracking: any[]
}

export const InfoSection = (props: IProps) => {
  return (
    <div className={"bg-white w-full p-2 flex flex-col gap-1"}>
      <div className={"flex items-center gap-1 font-[590]"}>
        <p className={"m-0 text-[#1A1A1A] text-[14px] leading-5"}>Mã vận đơn:</p>
        <p className={"m-0 text-primary text-[14px] leading-5"}>{props?.code}</p>
      </div>
      <p className={"m-0 text-[#7D7E7E] text-[12px] leading-[18px]"}>
        Số lượng kiện: <span className={"text-[#1A1A1A]"}>{find(props?.dataOrderTracking, { code: props?.code })?.packages?.length}</span>
      </p>
    </div>
  )
}
