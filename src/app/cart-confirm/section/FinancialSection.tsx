import { Divider } from "antd"
import { sumBy } from "lodash"
import { useMemo, useState } from "react"
import { faCircleInfo, faClose } from "@fortawesome/pro-regular-svg-icons"
import { faPiggyBank } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Drawer } from "@/component/DesignSystem/Basic/Drawer"
import { useCurrency } from "@/hook/currency"
import { IOrder } from "@/type/Order"
import { vnFormatter } from "@/util/Currency"

export const FinancialSection = ({ orders, refStep5 }: { orders: IOrder; refStep5: any }) => {
  const [isShowModal, setIsShowModal] = useState<boolean>(false)
  const [isShowModal2, setIsShowModal2] = useState<boolean>(false)
  const { formatOriginCurrency, rateValue, convertOriginToTargetCurrency } = useCurrency()
  const memberDiscount = useMemo(() => sumBy(orders?.orderViews, (d) => d?.memberDiscount) || 0, [orders?.orderViews])

  const discountMemberFee = useMemo(() => {
    return (sumBy(orders?.orderViews, (d) => d?.internationalShippingFee) || 0) / 10
  }, [orders?.orderViews])

  return (
    <>
      <div className="p-2 flex flex-col bg-white mt-2 gap-2">
        <div className="text-sm font-semibold">Thông tin đơn hàng</div>
        <div className=" flex flex-row justify-between">
          <div className="text-xs text-gray_600">Tổng Vốn hàng hoá (tạm tính)</div>
          <div className="text-xs text-gray_900 font-medium">
            {formatOriginCurrency(orders?.totalInventoryValue as number).formattedAmount}{" "}
            <span className="text-xs text-gray_600 font-normal">({vnFormatter(orders?.totalInventoryValue * Number(rateValue))})</span>
          </div>
        </div>
        <div className=" flex flex-row justify-between">
          <div className="text-xs text-gray_600">Tổng Phí nhập hàng (tạm tính)</div>
          <div className="text-xs text-gray_900 font-medium">
            {formatOriginCurrency(orders?.totalImportFee as number).formattedAmount}{" "}
            <span className="text-xs text-gray_600 font-normal">({vnFormatter(orders?.totalImportFee * Number(rateValue))})</span>
          </div>
        </div>
        {orders?.depositOnDemandFee > 0 && (
          <div className=" flex flex-row justify-between">
            <div className="text-xs text-gray_600">Phí thanh toán một phần</div>
            <div className="text-xs text-gray_900 font-medium">
              {formatOriginCurrency(orders?.depositOnDemandFee as number).formattedAmount}{" "}
              <span className="text-xs text-gray_600 font-normal">({vnFormatter(orders?.depositOnDemandFee * Number(rateValue))})</span>
            </div>
          </div>
        )}
        <div className=" flex flex-row justify-between">
          <div className="text-xs text-gray_600">Giảm giá từ voucher (tạm tính)</div>
          <div className="text-xs text-gray_900 font-medium">
            {formatOriginCurrency(orders?.totalCouponDiscountFee as number).formattedAmount}{" "}
            <span className="text-xs text-gray_600 font-normal">({vnFormatter(orders?.totalCouponDiscountFee * Number(rateValue))})</span>
          </div>
        </div>
        <div className=" flex flex-row justify-between">
          <div className="text-xs text-gray_600">Tổng tiền đã được ưu đãi từ SBM</div>
          <div className="text-xs text-red_700 font-medium">
            {formatOriginCurrency(-((orders?.totalCouponDiscountFee || 0) + memberDiscount + discountMemberFee) as number).formattedAmount}{" "}
            <span className="text-xs text-gray_600 font-normal">({vnFormatter(-(((orders?.totalCouponDiscountFee || 0) + memberDiscount + discountMemberFee) as number) * Number(rateValue))})</span>
          </div>
        </div>
        <Divider dashed className="my-2" />
        <div className=" flex flex-row justify-between items-center">
          <div className="text-xs text-gray_900 font-medium">Tổng tiền</div>
          <div className="text-base text-primary font-semibold">
            {formatOriginCurrency(orders?.totalPayment as number).formattedAmount} <span className="text-xs text-gray_600 font-normal">({vnFormatter(orders?.totalPayment * Number(rateValue))})</span>
          </div>
        </div>

        <Drawer title={null} closeIcon={null} open={isShowModal} placement={"bottom"}>
          <div className={"text-center relative"}>
            <div className={"text-[14px]"}>Giảm giá hội viên</div>
            <FontAwesomeIcon onClick={() => setIsShowModal(false)} className={"absolute top-[5px] right-[10px] text-gray_300"} icon={faClose} />
          </div>
          <div className={"mb-[16px] text-[12px]"}>Sẽ được cập nhật giá cuối cùng trong chi tiết đơn hàng khi lên đơn thành công</div>
          <div onClick={() => setIsShowModal(false)} className={"mt-[48px] w-full bg-primary text-[16px] text-white text-center h-[40px] leading-[40px] rounded-[8px]"}>
            Đóng
          </div>
        </Drawer>
        <Drawer title={null} closeIcon={null} onClose={() => setIsShowModal2(false)} open={isShowModal2} placement={"bottom"}>
          <div className={"text-center relative"}>
            <div className={"text-base font-medium"}>Tổng tiền đã được ưu đãi từ SBM</div>
            <FontAwesomeIcon onClick={() => setIsShowModal2(false)} className={"absolute top-[5px] right-[10px] text-gray_300"} icon={faClose} />
          </div>
          <div className="my-4 text-gray_600 text-start">Bạn đã tiết kiệm được từ SaboMall:</div>
          <div className="text-green_400 text-xs font-medium text-start">Ưu đãi từ voucher + giảm giá hội viên + giảm phí hội viên</div>
          <div onClick={() => setIsShowModal2(false)} className={"mt-4 w-full bg-primary text-[16px] text-white text-center h-[40px] leading-[40px] rounded-[8px]"}>
            Đóng
          </div>
        </Drawer>
      </div>
      <div className="bg-[#EEFBF6] py-1 mt-2">
        <div className={"px-2 py-2 flex items-center gap-3 text-xs"} ref={refStep5}>
          <FontAwesomeIcon icon={faPiggyBank} className="text-sm text-green_900" />
          <div>
            <span className="text-gray_900">Bạn đã tiết kiệm được</span>{" "}
            <span className="text-green_900 font-semibold">{formatOriginCurrency(((orders?.totalCouponDiscountFee || 0) + memberDiscount + discountMemberFee) as number).formattedAmount}</span>
            <span onClick={() => setIsShowModal2(true)} className="text-green_900">
              ({convertOriginToTargetCurrency((orders?.totalCouponDiscountFee || 0) + memberDiscount + discountMemberFee)?.formattedAmount})
            </span>
            <FontAwesomeIcon onClick={() => setIsShowModal2(true)} icon={faCircleInfo} className="text-xs text-green_400 ml-1" />
          </div>
        </div>
      </div>
    </>
  )
}
