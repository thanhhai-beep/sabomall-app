import { Divider, Drawer } from "antd"
import { useState } from "react"
import { faClose } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { drawerStyle } from "@/component/Services/style"
import { useCurrency } from "@/hook/currency"
import { IOrder } from "@/type/Order"
import { vnFormatter } from "@/util/Currency"

export const TotalAmountSession = ({ orders }: { orders: IOrder }) => {
  const [isShowModal, setIsShowModal] = useState<boolean>(false)
  const { formatOriginCurrency, rateValue } = useCurrency()

  return (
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
      <Divider dashed className="my-2 border-spacing-2" />
      <div className=" flex flex-row justify-between items-center">
        <div className="text-xs text-gray_900 font-medium">Tổng tiền</div>
        <div className="text-base text-primary font-semibold">
          {formatOriginCurrency(orders?.totalPayment as number).formattedAmount} <span className="text-xs text-gray_600 font-normal">({vnFormatter(orders?.totalPayment * Number(rateValue))})</span>
        </div>
      </div>
      {isShowModal && (
        <Drawer
          rootClassName={drawerStyle}
          title={
            <div className={"text-center relative"}>
              <div className={"text-[14px]"}>Giảm giá hội viên</div>
              <FontAwesomeIcon onClick={() => setIsShowModal(false)} className={"absolute top-[5px] right-[10px] text-gray_300"} icon={faClose} />
            </div>
          }
          closeIcon={null}
          open={true}
          placement={"bottom"}
          height={260}
        >
          <div className={"mb-[16px] text-[12px]"}>Sẽ được cập nhật giá cuối cùng trong chi tiết đơn hàng khi lên đơn thành công</div>
          <div onClick={() => setIsShowModal(false)} className={"mt-[48px] w-full bg-primary text-[16px] text-white text-center h-[40px] leading-[40px] rounded-[8px]"}>
            Đóng
          </div>
        </Drawer>
      )}
    </div>
  )
}
