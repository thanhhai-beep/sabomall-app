import { Divider, Spin, Switch } from "antd"
import classNames from "classnames"
import { useState } from "react"
import { LoadingOutlined } from "@ant-design/icons"
import { faCircleInfo, faSackDollar, faTriangleExclamation, faXmark } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Drawer } from "@/component/DesignSystem/Basic/Drawer"
import { useCurrency } from "@/hook/currency"
import { useFinancialOrders } from "@/hook/draft-order/useFinancialOrders"
import { IOrder } from "@/type/Order"

export const BottomSection = ({
  orders,
  loadingCreateOrder,
  onSubmit,
  refStep4,
  updateOrder,
}: {
  orders: IOrder
  loadingCreateOrder: boolean
  onSubmit: Function
  updateOrder?: ({ depositOnDemand, type }: { depositOnDemand?: number; type?: any }) => void
  refStep4: any
}) => {
  const [openInfo, setOpenInfo] = useState(false)
  const { totalOrderItem, totalQuantity } = useFinancialOrders(orders?.orderViews)
  const { formatOriginCurrency, convertOriginToTargetCurrency } = useCurrency()

  return (
    <div className="flex flex-col bg-white fixed bottom-0 w-full">
      <div className="flex flex-row justify-between px-4 py-2 bg-wax-flower-70">
        <div className="text-[10px] text-gray_600">
          Phân Loại: <span className="font-medium text-gray_900 text-xs">{totalOrderItem} loại</span>
        </div>
        <div className="text-[10px] text-gray_600">
          Số Lượng: <span className="font-medium text-gray_900 text-xs">{totalQuantity} sản phẩm</span>
        </div>
      </div>
      {!orders.orderViews[0].services.includes("domestic_shipping") && (
        <>
          <div className=" py-1 bg-white">
            <div ref={refStep4} className="flex justify-between items-center px-4  py-1 bg-white">
              <div className="text-xs ">
                <FontAwesomeIcon className={"text-primary mr-1"} icon={faSackDollar} />
                Trả trước <span className="text-xs font-medium text-primary">50% </span>
                <span>tổng vốn hàng hoá</span>
                <FontAwesomeIcon className={"text-gray_300 ml-1"} icon={faCircleInfo} onClick={() => setOpenInfo(true)} />
              </div>
              <Switch
                className={"bg-neutral_300 [&.ant-switch-checked]:bg-primary"}
                size="default"
                checked={orders.orderViews[0].depositOnDemand === 50}
                onChange={(val) => updateOrder?.({ depositOnDemand: val ? 50 : 100, type: "deposit" })}
              />
            </div>
          </div>
          <Divider className="m-0 bg-neutral_300" />
        </>
      )}
      <div className="flex flex-row justify-between px-4 py-2">
        <div className="flex items-center gap-1">
          <div className="text-xs text-gray_300">Cần thanh toán:</div>
          <div className="flex flex-col">
            <div className="text-xs text-primary font-medium">{formatOriginCurrency(orders?.totalPaymentThisTime)?.formattedAmount} </div>
            <div className="text-gray_700 font-medium text-xs">({convertOriginToTargetCurrency(orders?.totalPaymentThisTime as number)?.formattedAmount})</div>
          </div>
        </div>
        <button
          onClick={() => {
            if (!loadingCreateOrder) {
              onSubmit()
            }
          }}
          className={classNames("h-[40px] px-4 text-white text-sm bg-gradient-to-r flex justify-center items-center rounded-lg from-primary to-orange_600", loadingCreateOrder && "opacity-50")}
        >
          {loadingCreateOrder && <Spin indicator={<LoadingOutlined style={{ fontSize: 16, marginRight: 6, color: "#fff" }} spin />} />}
          Thanh toán
        </button>
      </div>

      <Drawer className="flex flex-col" placement={"bottom"} closable={false} onClose={() => setOpenInfo(false)} open={openInfo} key={"bottom"}>
        <div className="w-full flex mb-4 px-2">
          <div className="font-semibold text-base mx-auto w-fit">Lựa chọn thanh toán linh hoạt</div>
          <FontAwesomeIcon onClick={() => setOpenInfo(false)} className="text-[20px] text-gray_300" icon={faXmark} />
        </div>
        <div>
          <div className="mb-2">
            <img src={"/payment.png"} className="w-32" alt="" />
          </div>
          <span className="text-xs text-gray_700">
            Bạn chỉ phải thanh toán trước <span className="text-primary font-medium">50%</span> tiền vốn, số tiền còn lại thanh toán khi bạn nhận được hàng
          </span>
          <div className="mt-4 text-left flex items-start">
            <FontAwesomeIcon className={"text-yellow_900 mr-1"} icon={faTriangleExclamation} />
            <span className="text-xs text-gray_900">Lưu ý: Trả trước 50% khiến cho đơn hàng của bạn phải tính thêm 1 khoản phí!</span>
          </div>
        </div>
        <button
          onClick={() => {
            setOpenInfo(false)
          }}
          className={classNames("h-[40px] w-full bg-primary mt-8 px-4 text-white text-sm flex justify-center items-center rounded-lg from-primary to-orange_600", loadingCreateOrder && "opacity-50")}
        >
          Đóng
        </button>
      </Drawer>
    </div>
  )
}
