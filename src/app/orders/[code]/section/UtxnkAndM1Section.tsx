import { BasicInfoSection } from "./BasicInfoSection"
import { FooterSection } from "./FooterSection"
import { BottomCreate } from "./ImportExport/BottomCreate"
import ProductList from "./ImportExport/ProductList"
import IEProvider from "./ImportExport/Provider"
import VATInvoice from "./ImportExport/VATInvoice"
import { NoteSection } from "./NoteSection"
import { ProductSection } from "./ProductSection"
import { ServicesSection } from "./ServicesSection"
import { SummarySection } from "./SummarySection"
import TotalRefundSection from "./TotalRefundSection"
import { isEmpty } from "lodash"
import React, { useEffect, useState } from "react"
import { useCurrency } from "@/hook/currency"

interface Props {
  address: any
  orderDetail: any
  status: string
  orderItems: any
  totalRefund: number
  refetchOrder: any
}

export const UtxnkAndM1Section: React.FC<Props> = ({ address, orderDetail, status, orderItems, totalRefund, refetchOrder }) => {
  const { formatOriginCurrency, convertOriginToTargetCurrency } = useCurrency()
  const [heightFooter, setHeightFooter] = useState<number>(48)
  const [checkService, setCheckService] = useState<boolean>(false)

  useEffect(() => {
    if (document.getElementById("footerDetail")) {
      const footerDom = document?.getElementById("footerDetail")
      if (footerDom?.offsetHeight) {
        setHeightFooter(footerDom?.offsetHeight + 20)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [document.getElementById("footerDetail")])

  return (
    <div>
      <div className={`mt-2 grid grid-cols-1 gap-2 ${heightFooter > 80 ? "mb-[120px]" : "mb-[48px]"}`}>
        <BasicInfoSection address={address} status={status} orderDetail={orderDetail} />
        {!orderDetail?.eiOrder && <ServicesSection address={address} orderDetail={orderDetail} setCheckService={setCheckService} />}
        {!isEmpty(orderDetail?.remark) && !orderDetail?.eiOrder && <NoteSection orderDetail={orderDetail} />}
        <ProductSection
          IEOrder
          orderItems={orderItems}
          status={status}
          formatOriginCurrency={formatOriginCurrency}
          convertOriginToTargetCurrency={convertOriginToTargetCurrency}
          marketplace={orderDetail?.marketplace}
          checkService={checkService}
        />
        {!orderDetail?.eiOrder ? (
          <>
            <SummarySection status={status} orderDetail={orderDetail} orderItems={orderItems} />
            {totalRefund > 0 && <TotalRefundSection totalRefund={totalRefund} />}
          </>
        ) : (
          <>
            <IEProvider />
            {orderDetail?.eiInfo?.invoice && <VATInvoice eiInfo={orderDetail?.eiInfo} />}
            <ProductList products={orderDetail?.eiInfo?.products} />
            <BottomCreate orderDetail={orderDetail} refetchOrder={refetchOrder} />
          </>
        )}
      </div>
      <FooterSection status={orderDetail?.status} orderDetail={orderDetail} />
    </div>
  )
}
