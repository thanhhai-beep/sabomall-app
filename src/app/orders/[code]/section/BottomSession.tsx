import { Button } from "@component/DesignSystem/Basic"
import { IOrder } from "@/type/Order"

interface IProps {
  orders: IOrder
}

export const BottomSession = (props: IProps) => {
  return (
    <div className={"border-t-[1px] border-[#EBEBEB] border-solid fixed bottom-0 w-screen shadow-[0_-1px_6px_rgba(16,24,40,0.10)]"}>
      <div className={"bg-white p-4  border-t-[1px] border-[#EBEBEB] border-solid  w-screen"}>
        <Button
          onClick={() => {
            window.location.href = `/order-payment?orders=${props?.orders.orderViews.map((order) => order.code).join(",")}`
          }}
          className={`h-10 text-base leading-[] font-normal`}
          block
          type="primary"
          size="large"
          title="Thanh toán"
        />
      </div>
    </div>
  )
}
