import { Button, Divider } from "antd"
import { filter, get, includes, isNumber, map } from "lodash"
import { ICON_MEMBERSHIP } from "public/icons"
import { useMemo, useState } from "react"
import { faCircleQuestion, faClose } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Drawer } from "@/component/DesignSystem/Basic/Drawer"
import { useCurrency } from "@/hook/currency"
import { feeNameMapping, useGetFees } from "@/hook/draft-order/useGetFees"
import { OrderView } from "@/type/Order"
import { vnFormatter } from "@/util/Currency"

const DRAWER_INFO_FOR_FEE = {
  purchasing: {
    title: "Phí dịch vụ đảm bảo hàng hoá",
    content: "Phí đảm bảo hàng hoá là phí bắt buộc nếu bạn vận chuyển qua đối tác của SaboMall!",
    isShowAction: true,
  },
  memberDiscount: {
    title: "Giảm giá hội viên",
    content: "Giảm giá hội viên bao gồm cả giảm giá tiền hàng + giảm (hoặc miễn phí) phí VCNĐ TQ",
    isShowAction: false,
  },
  internationalShippingFee: {
    title: "Giảm phí hội viên",
    content: "Hội viên của SaboMall được ưu đãi giảm 10% phí VCQT",
    isShowAction: false,
  },
  depositOnDemandFee: {
    title: "Phí thanh toán 1 phần",
    content: "Phí thanh toán một phần áp dụng khi bạn chọn tỷ lệ thanh toán trước <100%.",
    isShowAction: true,
  },
  feeVietnam: {
    title: "Phí vận chuyển nội địa Việt Nam",
    content: "Phí VCNĐ Việt Nam được tạm tính dựa trên cân nặng sản phẩm ước lượng của SaboMall, phí thực tế sẽ được cập nhật khi hàng về đến Việt Nam.",
    isShowAction: true,
  },
}

export const AmountSession = ({ order }: { order: OrderView }) => {
  const { formatOriginCurrency, rateValue } = useCurrency()
  const [isShowInfoFee, setIsShowInfoFee] = useState<boolean>(false)
  const [isShowInfoFeePurchasing, setIsShowInfoFeePurchasing] = useState<boolean>(false)
  const [typeFee, setTypeFee] = useState<any>("")

  const { fees } = useGetFees(order.m1OrderInfo)
  const filterFees = useMemo(() => {
    const excludeTypeFee = ["additional_other", "emd_fee", "normal_shipping", "domestic_shipping"]
    return filter(fees, (fee) => !includes(excludeTypeFee, fee.type))
  }, [fees])

  return (
    <>
      <div className="bg-white flex flex-col p-2">
        <div className="flex flex-row justify-between">
          <div className="font-medium text-gray-900">1. Tiền vốn hàng hoá</div>
          <div className="text-xs text-primary font-medium">
            {formatOriginCurrency(order.sumPayment as number).formattedAmount} <span className="text-xs text-gray_600 font-normal">({vnFormatter(order.sumPayment * Number(rateValue))})</span>
          </div>
        </div>
        <div className="flex flex-row justify-between mt-3 ml-3.5">
          <div className="text-gray_700 text-xs">Tiền hàng</div>
          <div className="text-xs text-gray_900 font-medium">{formatOriginCurrency(order.initialCapital as number).formattedAmount}</div>
        </div>
        <div className="flex flex-row justify-between mt-3 ml-3.5">
          <div className="text-gray_700 text-xs">
            Phí vận chuyển nội địa TQ <span className="text-gray_300">(tạm tính)</span>
          </div>
          <div className="text-xs text-gray_900 font-medium">{isNumber(order?.sumCarriage) ? formatOriginCurrency(order.sumCarriage as number).formattedAmount : "--"}</div>
        </div>
        <div className="flex flex-row justify-between mt-3 ml-3.5">
          <div className="text-gray_700 text-xs">
            Giảm giá hội viên
            <img
              src={ICON_MEMBERSHIP}
              alt=""
              onClick={() => {
                setTypeFee("memberDiscount")
                setIsShowInfoFee(true)
              }}
              className="align-middle ml-1 w-5 object-contain"
            />
          </div>
          <div className="text-xs text-green_900 font-medium">{formatOriginCurrency(-order.memberDiscount as number).formattedAmount}</div>
        </div>

        <div className="flex flex-row justify-between items-center mt-6">
          <div className="font-medium text-gray-900">
            2. Phí nhập hàng <span className="text-gray_300">(tạm tính)</span>
          </div>
          <div className="text-xs text-primary font-medium">
            {formatOriginCurrency((order.totalFee + (order.depositOnDemandFee || 0)) as number).formattedAmount}{" "}
            <span className="text-xs text-gray_600 font-normal">({vnFormatter((order.totalFee + (order.depositOnDemandFee || 0)) * Number(rateValue))})</span>
          </div>
        </div>
        {!["domestic_shipping"].includes(order.services[0]) && (
          <>
            <div className="flex flex-row justify-between mt-3 ml-3.5">
              <div className="text-gray_700 text-xs" onClick={() => setIsShowInfoFeePurchasing(true)}>
                Phí vận chuyển quốc tế <span className="text-gray_300">(tạm tính)</span>
                <FontAwesomeIcon className="text-sm text-gray_300 ml-1" icon={faCircleQuestion} />
              </div>
              <div className="text-xs text-gray_900 font-medium">
                {order.internationalShippingFee > 0 ? formatOriginCurrency(order.internationalShippingFee as number).formattedAmount : "Đang cập nhật"}
              </div>
            </div>
            <div className="flex flex-row justify-between mt-3 ml-3.5">
              <div
                className="text-gray_700 text-xs"
                onClick={() => {
                  setIsShowInfoFee(true)
                  setTypeFee("feeVietnam")
                }}
              >
                Phí vận chuyển nội địa Việt Nam <span className="text-gray_300">(tạm tính)</span>
                <FontAwesomeIcon className="text-sm text-gray_300 ml-1" icon={faCircleQuestion} />
              </div>
              <div className="text-xs text-gray_900 font-medium">{order?.vietnamDomesticShippingFee > 0 ? formatOriginCurrency(order?.vietnamDomesticShippingFee)?.formattedAmount : "--"}</div>
            </div>
            {map(filterFees, (e) => {
              return (
                <div
                  key={e.type}
                  className="flex flex-row justify-between mt-3 ml-3.5"
                  onClick={() => {
                    setTypeFee(e.type)
                    setIsShowInfoFee(true)
                  }}
                >
                  <div className="text-gray_700 text-xs">
                    {feeNameMapping[e.type]}
                    {!["inspection_advance"].includes(e.type) && <FontAwesomeIcon className="text-sm text-gray_300 ml-1" icon={faCircleQuestion} />}
                  </div>
                  <div className="text-xs text-gray_900 font-medium">{e.provisionalAmount == null ? "--" : formatOriginCurrency(e.provisionalAmount as number).formattedAmount} </div>
                </div>
              )
            })}
            <div className="flex flex-row justify-between mt-3 ml-3.5">
              <div
                className="text-gray_700 text-xs"
                onClick={() => {
                  setIsShowInfoFee(true)
                  setTypeFee("depositOnDemandFee")
                }}
              >
                Phí thanh toán 1 phần
                <FontAwesomeIcon className="text-sm text-gray_300 ml-1" icon={faCircleQuestion} />
              </div>
              <div className="text-xs text-gray_900 font-medium">{formatOriginCurrency(order.depositOnDemandFee as number).formattedAmount} </div>
            </div>
            <div className="flex flex-row justify-between mt-3 ml-3.5">
              <div>
                <div
                  className="text-gray_700 text-xs"
                  onClick={() => {
                    setTypeFee("internationalShippingFee")
                    setIsShowInfoFee(true)
                  }}
                >
                  Giảm phí hội viên
                  <img src={ICON_MEMBERSHIP} alt="" className="align-middle ml-1 w-5 object-contain" />
                </div>
                <div className={"text-[10px] text-green_900"}>(-10% phí vận chuyển quốc tế)</div>
              </div>
              <div className="text-xs text-green_900 font-medium">{formatOriginCurrency(-order?.membershipDiscount as number).formattedAmount} </div>
            </div>
          </>
        )}
        {order?.couponCode && (
          <div className="flex flex-row justify-between mt-6">
            <div className="font-medium text-gray-900 flex items-center gap-1">
              3. Giảm giá từ Voucher
              <img src="/cart/icon-coupon.svg" alt="" />
            </div>
            <div className="text-xs text-primary font-medium">
              <div className="flex flex-col items-end">
                <div className="text-primary text-xs">{order?.couponCode}</div>
                <div className="text-green_900 text-xs font-medium">
                  {formatOriginCurrency(-order?.totalCouponDiscountFee)?.formattedAmount}
                  <span className="ml-1 text-gray_600 font-normal">({vnFormatter(-order?.totalCouponDiscountFee * rateValue)})</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <Divider className="my-6 bg-neutral_300" dashed />
        <div className="flex items-center justify-between mb-4">
          <div className="text-xs font-medium">
            Tổng tiền <span className="text-gray_700">(1+2-3) tạm tính</span>
          </div>
          <div className="font-medium text-primary text-sm">
            {formatOriginCurrency((order?.sumPayment + order?.totalFee - (order?.totalCouponDiscountFee || 0)) as number).formattedAmount}{" "}
            <span className="text-xs text-gray_300 font-normal">({vnFormatter(((order?.sumPayment + order?.totalFee - (order?.totalCouponDiscountFee || 0)) as number) * Number(rateValue))})</span>
          </div>
        </div>
      </div>
      <Drawer closeIcon={null} open={isShowInfoFee} placement={"bottom"} onClose={() => setIsShowInfoFee(false)}>
        <div className={"text-center relative mb-4"}>
          <div className={"text-[16px] font-semibold text-gray_900 mt-1"}>{get(DRAWER_INFO_FOR_FEE, typeFee)?.title}</div>
          <FontAwesomeIcon onClick={() => setIsShowInfoFee(false)} className={"absolute top-[-0px] right-[-5px] text-base text-gray_600"} icon={faClose} />
        </div>
        <div className="text-start text-gray_900">{get(DRAWER_INFO_FOR_FEE, typeFee)?.content}</div>
        {get(DRAWER_INFO_FOR_FEE, typeFee)?.isShowAction && (
          <div className="flex justify-between gap-2 mt-4">
            <Button
              onClick={() => setIsShowInfoFee(false)}
              className="h-10 text-sm flex-1 bg-orange_300 text-orange_800 border-none rounded-lg flex items-center justify-center"
              href={"https://help.sabomall.com/bieu-phi/co-cau-bieu-phi"}
              target={"_blank"}
            >
              Xem biểu phí
            </Button>
            <Button onClick={() => setIsShowInfoFee(false)} className="h-10 text-sm flex-1 bg-orange_800 text-white border-none rounded-lg">
              Xác nhận
            </Button>
          </div>
        )}
      </Drawer>
      <Drawer closeIcon={null} open={isShowInfoFeePurchasing} placement={"bottom"} onClose={() => setIsShowInfoFeePurchasing(false)}>
        <div className={"text-center relative mb-4"}>
          <div className={"text-[16px] font-semibold text-gray_900 mt-1"}>Phí Vận chuyển Quốc Tế tạm tính</div>
          <FontAwesomeIcon onClick={() => setIsShowInfoFeePurchasing(false)} className={"absolute top-[-0px] right-[-5px] text-base text-gray_600"} icon={faClose} />
        </div>
        <div className="text-start text-gray_900">Phí VCQT được tạm tính dựa trên cân nặng sản phẩm ước lượng của SaboMall, phí thực tế sẽ được cập nhật khi hàng về đến kho Trung Quốc.</div>
        <div className="flex justify-between gap-2 mt-4">
          <Button
            onClick={() => setIsShowInfoFeePurchasing(false)}
            className="h-10 text-sm flex-1 bg-orange_300 text-orange_800 border-none rounded-lg flex items-center justify-center"
            href={"https://help.sabomall.com/bieu-phi/co-cau-bieu-phi"}
            target={"_blank"}
          >
            Xem biểu phí
          </Button>
          <Button onClick={() => setIsShowInfoFeePurchasing(false)} className="h-10 text-sm flex-1 bg-orange_800 text-white border-none rounded-lg">
            Xác nhận
          </Button>
        </div>
      </Drawer>
    </>
  )
}
