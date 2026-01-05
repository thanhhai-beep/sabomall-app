import React from "react"
import { EIInformation } from "@/type/EIInformation"

type VATInvoiceProps = {
  eiInfo: EIInformation
}

const invoiceTypeMapping: { [key: string]: string } = {
  personal: "Cá nhân",
  household: "Hộ kinh doanh cá thể",
  enterprise: "Doanh nghiệp",
}

function VATInvoice(props: VATInvoiceProps) {
  const { eiInfo } = props

  return (
    <div className="p-2 bg-white space-y-2">
      <div className="text-sm font-semibold capitalize">Thông tin nhận hoá đơn GTGT</div>
      <div className="space-y-2">
        {eiInfo?.type && (
          <div className="flex leading-[18px] w-full justify-between">
            <span className="text-gray_600 text-sm">Loại hình kinh doanh: </span>
            <span>{invoiceTypeMapping[eiInfo?.type]}</span>
          </div>
        )}
        {eiInfo?.invoiceName && (
          <div className="flex leading-[18px] w-full justify-between">
            <span className="text-gray_600 text-sm">Tên đơn vị: </span>
            <span className="max-w-[50%] text-right">{eiInfo?.invoiceName}</span>
          </div>
        )}
        {eiInfo?.invoiceDeputy && (
          <div className="flex leading-[18px] w-full justify-between">
            <span className="text-gray_600 text-sm">Người đại diện: </span>
            <span>{eiInfo?.invoiceDeputy}</span>
          </div>
        )}
        {eiInfo?.taxCode && (
          <div className="flex leading-[18px] w-full justify-between">
            <span className="text-gray_600 text-sm">Mã số thuế: </span>
            <span>{eiInfo?.taxCode}</span>
          </div>
        )}
        {eiInfo?.phone && (
          <div className="flex leading-[18px] w-full justify-between">
            <span className="text-gray_600 text-sm">Số điện thoại liên hệ: </span>
            <span>{eiInfo?.phone}</span>
          </div>
        )}
        {eiInfo?.email && (
          <div className="flex leading-[18px] w-full justify-between">
            <span className="text-gray_600 text-sm">Email: </span>
            <span>{eiInfo?.email}</span>
          </div>
        )}
        {eiInfo?.address && (
          <div className="flex leading-[18px] w-full justify-between">
            <span className="text-gray_600 text-sm min-w-12">Địa chỉ: </span>
            <span className="text-right max-w-52">{eiInfo?.address}</span>
          </div>
        )}
        {eiInfo?.note && (
          <div className="flex leading-[18px] w-full justify-between">
            <span className="text-gray_600 text-sm min-w-12">Ghi chú: </span>
            <span>{eiInfo?.note}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default VATInvoice
