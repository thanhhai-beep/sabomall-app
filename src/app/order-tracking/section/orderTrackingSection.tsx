import React from "react"
import { faAngleRight } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

interface IProps {
  ordersTracking: any[]
  orderCode: any
}
export const OrderTrackingSection = (props: IProps) => {
  return (
    <div className={"bg-white w-full p-2"}>
      <p className={"m-0 text-[16px] text-[#1A1A1A] leading-[24px] font-[590] mb-4"}>Danh sách mã vận đơn</p>
      <div className={"flex flex-col gap-3 "}>
        {props?.ordersTracking?.map((item: any, i: number) => (
          <div key={i}>
            <div className={"flex items-center justify-between m-0"} onClick={() => (window.location.href = `/order-tracking/${item?.code}?orderCode=${props?.orderCode}`)}>
              <div className={"flex items-center gap-1"}>
                <p className={"m-0 text-[#1A1A1A] text-[14px] leading-5"}>Mã vận đơn:</p>
                <p className={"m-0 text-primary text-[14px] leading-5"}>{item?.code}</p>
                <p className={"m-0 text-[#B1B1B1] text-[12px] leading5"}>({item?.packages?.length} kiện hàng)</p>
              </div>

              <FontAwesomeIcon icon={faAngleRight} className={"w-4 h-4 text-[#C0C0C0]"} />
            </div>
            {i !== props?.ordersTracking?.length - 1 && <div className={"h-0 border-[0.5px] border-solid border-[#EBEBEB]"}></div>}
          </div>
        ))}
      </div>
    </div>
  )
}
