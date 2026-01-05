// import { Button } from "antd"
import { useSearchParams } from "next/navigation"
import React from "react"
import { css } from "@emotion/css"
import { faTriangleExclamation } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Button } from "@/component/DesignSystem/Basic"

interface IProps {
  total: number
  formatOriginCurrency?: any
  convertOriginToTargetCurrency?: any
  totalUnpaid: number
  orderStatus: string
  handleOpenModal: (type: string) => void
  orderCode: string
  totalPackages: number
}

export const FooterBlock = (props: IProps) => {
  const numberBreakUI = 10000
  const searchParams = useSearchParams()
  const statuses = searchParams?.has("statuses") ? searchParams.get("statuses")?.split(",") : []

  return (
    <div>
      <div
        className={css`
          width: 100%;
          height: 1px;
          background-image: repeating-linear-gradient(90deg, #ebebeb 0 6px, transparent 6px 12px);
        `}
      ></div>
      {props?.orderStatus === "DELIVERING" && props?.totalUnpaid > 0 && (
        <div className="border border-yellow_900 bg-yellow_100 rounded w-full px-2 py-1 mt-2">
          <FontAwesomeIcon icon={faTriangleExclamation} className="text-yellow_900 text-xs float-left mt-0.5" />
          <div className="text-xs font-normal text-gray_900 indent-1">Đơn hàng đang được giao tới bạn, vui lòng thanh toán số tiền còn thiếu cho Đơn vị vận chuyển nhé!</div>
        </div>
      )}
      <div className={"text-[40px] flex justify-between items-center h-[44px] pt-3"}>
        <p className={"text-sm text-gray_900"}>
          {"Tổng tiền: "}
          <div className={"text-base leading-[22px] font-semibold text-primary mr-1 inline"}>{props?.formatOriginCurrency(props?.total)?.formattedAmount}</div>
          {/*<div className={"leading-[22px] text-gray_600 text-xs font-[400] text-end inline"}>({props?.convertOriginToTargetCurrency(props?.total)?.formattedAmount})</div>*/}
          <div className={`leading-[22px] text-gray_600 text-xs font-[400] text-end ${props?.total > numberBreakUI ? "" : "inline"}`}>
            ({props?.convertOriginToTargetCurrency(props?.total)?.formattedAmount})
          </div>
        </p>

        {props?.totalUnpaid == 0 && !["DELIVERING"].includes(props?.orderStatus) ? (
          <p className={"text-green_900 text-sm font-medium"}>{statuses?.includes("CANCELLED") || statuses?.includes("OUT_OF_STOCK") ? "Đã hoàn tiền" : "Đã thanh toán"}</p>
        ) : (
          props?.totalUnpaid <= 0 &&
          ["DELIVERING"].includes(props?.orderStatus) && (
            <Button
              onClick={(e) => {
                e.stopPropagation()
                props?.handleOpenModal(props?.orderCode)
              }}
              variant="primary"
              title="Đã nhận hàng"
              size="small"
              className={css({
                borderRadius: "4px !important",
                fontSize: "12px !important",
              })}
            />
          )
        )}
        {["PUTAWAY", "TRANSPORTING", "READY_FOR_DELIVERY", "DELIVERING"].includes(props?.orderStatus) && props?.totalUnpaid > 0 && (
          <Button
            onClick={(e) => {
              e.stopPropagation()
              window.location.href = `/order-payment?orders=${props?.orderCode}&status=settlement`
            }}
            disabled={["DELIVERING"].includes(props?.orderStatus)}
            variant="primary"
            title="Tất toán"
            size="small"
            className={css({
              borderRadius: "4px !important",
              fontSize: "12px !important",
            })}
          />
        )}
        {/*<Button className="text-sm bg-primary text-white border-none rounded-2xl h-8">Thanh toán</Button>*/}
        {/*<Button className="text-sm bg-primary text-white border-none rounded-2xl h-8">Tất toán</Button>*/}
      </div>
    </div>
  )
}
