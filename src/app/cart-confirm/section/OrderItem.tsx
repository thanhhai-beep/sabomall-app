import { FinancialOrder } from "./FinancialOrder"
import Link from "next/link"
import { SKU_DEFAULT } from "public/cart"
import { useMemo } from "react"
import { CashbackSection } from "@app/cart-confirm/section/CashbackSection"
import { faCircleInfo, faXmark } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { INFO_MARKETPLACE } from "@util/constant"
import { Services } from "@/component/Services"
import { useCurrency } from "@/hook/currency"
import { IAttribute, OrderView } from "@/type/Order"
import { ITenant } from "@/type/Tenant"
import { isChinese } from "@/util/Common"
import { vnFormatter } from "@/util/Currency"

export const OrderItem = ({
  order,
  updateOrder,
  refObj,
}: {
  refObj: {
    refStep2: any
    refStep3: any
  }
  order: OrderView
  updateOrder?: any
  tenantConfig: ITenant
}) => {
  const { formatOriginCurrency, rateValue } = useCurrency()

  const getAttributes = (value?: string) => {
    try {
      const attributes: IAttribute[] = JSON.parse(value ?? "") as IAttribute[]
      return Array.isArray(attributes) ? attributes : []
    } catch (error) {
      return []
    }
  }

  const totalPayment = useMemo(() => formatOriginCurrency(order!.sumPayment + order!.totalFee - order!.totalCouponDiscountFee).amount, [order, formatOriginCurrency])

  const isShowWarning = useMemo(() => {
    if (order!.depositOnDemand === 50) {
      return totalPayment - order!.sumPayment / 2 > 150
    } else {
      return (totalPayment - order!.sumPayment || 0) > 150
    }
  }, [totalPayment, order])

  return (
    <div className="bg-white gap-2">
      <div className="text-sm text-gray_900 font-medium mx-2 mt-2">Sản phẩm</div>

      <div className="text-xs text-gray_600 mt-1 mx-2 font-normal">
        <p className={"text-gray_900 m-0 grow flex items-center"}>
          {/*Nhà cung cấp:*/}
          <img alt={""} src={INFO_MARKETPLACE[order?.marketplace as string]?.icon} className="h-6 w-[60px] border rounded-lg border-neutral_300" />

          <span className="font-normal ml-2"> {isChinese(order?.supplier as string) ? `${order?.supplier} (${order?.supplierTranslated})` : "Người bán từ 1688"}</span>
        </p>
      </div>
      {order?.orderItems.map((e) => {
        return (
          <div className="flex flex-1 gap-2 mx-2 mt-2" key={e.id}>
            <img alt={""} src={e.image ?? SKU_DEFAULT} className="w-[64px] h-[64px] rounded-xl" />
            <div className="flex flex-col  flex-1 gap-1">
              <div className="text-xs text-gray_900">{e.name}</div>
              <div>
                <div className="flex items-center justify-between">
                  <div className="text-[10px] text-gray_600">
                    {getAttributes(e.attributes)
                      .map((e) => e.value)
                      .toString()}
                  </div>
                </div>
                <div className="flex-1 flex truncate gap-1">
                  <div className="flex-1 items-center flex truncate gap-1">
                    <span className="text-sm text-primary font-medium text-right">{formatOriginCurrency(e?.wholeSalePriceOrigin)?.formattedAmount}</span>
                    <span className="text-xs text-gray_600 text-right">({vnFormatter((e.wholeSalePriceOrigin ?? 0) * Number(rateValue))})</span>
                  </div>

                  <div className="text-xs text-gray_900 gap-[2px]">
                    <FontAwesomeIcon icon={faXmark} className="text-[10px]" />
                    {e.quantity}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      })}
      {/* <BargainServices /> */}
      <FinancialOrder refObj={refObj} order={order} onChangeCoupon={(c: any) => updateOrder?.({ couponCode: c, code: order.code, type: "coupon" })} />
      <Services
        order={order}
        onChangeRemark={(r: any) => updateOrder?.({ remark: r, code: order.code, type: "remark" })}
        services={order.services}
        onChangeService={(s) => updateOrder?.({ services: s, code: order.code, type: "service" })}
      />
      <CashbackSection order={order} />
      {isShowWarning && !order?.services?.some((s) => ["domestic_shipping"].includes(s)) && (
        <div className="bg-[#FFEDEF] px-2 py-3 flex items-center gap-3 mt-4">
          <FontAwesomeIcon icon={faCircleInfo} className="text-xs text-red_800" />
          <span className="text-gray_900 text-xs">
            Đơn hàng này có thể <span className="text-red_700">không được hỗ trợ COD</span> do chính sách của đối tác vận chuyển nội địa Việt Nam.{" "}
            <Link href="https://help.sabomall.com/quy-dinh-chinh-sach/chinh-sach-van-chuyen-noi-dia-viet-nam" target="_blank" className="text-purple_100 underline">
              Xem Chính Sách
            </Link>
          </span>
        </div>
      )}
    </div>
  )
}
