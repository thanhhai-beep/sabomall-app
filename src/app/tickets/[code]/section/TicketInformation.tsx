import TicketAttachments from "./TicketAttachmentsView"
import { Image } from "antd"
import classNames from "classnames"
import Link from "next/link"
import { useParams, useSearchParams } from "next/navigation"
import { faAngleRight } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCurrency } from "@/hook/currency"
import { numberFormatter } from "@/util/Common"

type TicketInfomationProps = {
  data: { [key: string]: any }
  attachments: any[] | undefined
}

function TicketInformation(props: TicketInfomationProps) {
  const { data, attachments } = props
  const { code } = useParams()
  const searchParams = useSearchParams()

  const { formatOriginCurrency, convertOriginToTargetCurrency } = useCurrency()
  return (
    <>
      <div className={`p-2 rounded-xl bg-white flex flex-col gap-2 w-full ${["REFUND", "REJECT"].includes(data?.publicStateNewView?.code) && !data?.archived && "mb-14"}`}>
        <div className="flex gap-3">
          <Image className={classNames("rounded-xl w-16 h-16")} src={data?.thumbnail || `/img/ticket_default_img.png`} preview={false} />
          <div className="flex flex-col gap-1 py-0.5">
            <Link href={`/orders/${data?.relatedOrder}?status=${searchParams.get(`ord_stt`)}`} className={"no-underline"}>
              <span className="flex items-center gap-1 leading-[18px] text-gray_900">
                Đơn hàng: <span className="text-primary ">{data?.relatedOrder}</span>
              </span>
              {data?.relatedProduct && (
                <span className="mt-0.5 flex items-center gap-1 text-[10px] leading-[18px] text-[#B1B1B1]">
                  Mã sản phẩm:<span className="">{data?.relatedProduct}</span>
                </span>
              )}
            </Link>

            <span className="text-xs flex items-center leading-5">
              <Link href={`/tickets/${code}/comment`} className="text-[#FF4000] no-underline">
                Trao đổi trên khiếu nại <FontAwesomeIcon icon={faAngleRight} className="ml-1" />
              </Link>
            </span>
          </div>
        </div>

        <div className={classNames("p-2 flex flex-col gap-2 ", "rounded", "bg-[#F6F6F6]")}>
          <div className="flex justify-between text-xs leading-4">
            <span className="text-gray_600 text-xs whitespace-nowrap">Ngày tạo:</span>
            <span className="text-gray_900">{data?.createdAt}</span>
          </div>

          <div className="flex justify-between text-xs leading-4">
            <span className="text-gray_600 text-xs whitespace-nowrap">Lý do khiếu nại:</span>
            <span className="leading-[18px] text-gray_900">{data?.reason?.name}</span>
          </div>
          {(data?.notReceived || +data?.notReceived === 0) && data?.relatedProduct && data?.reason?.code === "not_received" && (
            <div className="flex justify-between text-xs leading-4">
              <span className="text-gray_600 text-xs whitespace-nowrap">Số lượng còn thiếu:</span>
              <span className="leading-[18px] text-gray_900">{+data?.notReceived === 0 ? "Tất cả" : numberFormatter(data?.notReceived)}</span>
            </div>
          )}
          {data?.description && (
            <div className="flex justify-between text-xs leading-4">
              <span className="text-gray_600 text-xs whitespace-nowrap">Mô tả:</span>
              <span className="leading-[18px] max-w-[65%] whitespace-pre-wrap break-all text-gray_900">{data?.description}</span>
            </div>
          )}
          {data?.suggest && (
            <div className="flex justify-between text-xs leading-4">
              <span className="text-gray_600 text-xs whitespace-nowrap">Số tiền đề xuất:</span>
              {/* <span>{data?.suggest}</span> */}
              <span className="flex gap-1 justify-end items-center leading-[18px]">
                <span className="font-medium text-gray_900">{formatOriginCurrency(+data?.suggest)?.formattedAmount}</span>
                <span className="text-xs text-gray_600 font-normal">({convertOriginToTargetCurrency(+data?.suggest)?.formattedAmount})</span>
              </span>
            </div>
          )}
          {data?.totalRefund && (
            <div className="flex justify-between text-xs leading-[18px]">
              <span className="text-gray_600 text-xs">Tiền hoàn:</span>
              {/* <span>{data?.totalRefund}</span> */}
              <span className="flex gap-1 justify-end items-center">
                <span className="font-medium text-green_900">{formatOriginCurrency(+data?.totalRefund)?.formattedAmount}</span>
                <span className="text-xs text-gray_600 font-normal">({convertOriginToTargetCurrency(+data?.totalRefund)?.formattedAmount})</span>
              </span>
            </div>
          )}
          <div className="flex justify-between text-xs leading-4">
            <span className="text-xs whitespace-nowrap text-gray_600">Phương án xử lý:</span>
            <span className="leading-[18px] font-medium text-gray_900">{data?.solution}</span>
          </div>
        </div>
        {attachments && attachments.length > 0 && (
          <div className="flex flex-col gap-2">
            <div>
              <span className="text-xs text-gray_600">Ảnh đính kèm</span>
            </div>
            <div className="">
              <TicketAttachments attachments={attachments} />
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default TicketInformation
