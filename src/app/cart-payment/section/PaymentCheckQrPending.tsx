import classNames from "classnames"
import { PAYMENT_FAILED } from "public/payment"

export const PaymentCheckQRPending = ({ onBack }: { onBack: () => void }) => {
  return (
    <div className=" bg-white  items-center flex flex-col h-screen p-4">
      <img src={PAYMENT_FAILED} className="w-[222px]  mt-[80px] h-[160px] object-contain" />
      <div className={classNames("capitalize text-2xl font-bold mt-8 mb-4  text_gray_900")}>{"Đang xử lý..."}</div>
      <div className="text-xs text-gray_900 text-center  mb-14">{"Chúng tôi vẫn chưa thể xác nhận giao dịch của bạn, vui lòng liên hệ CSKH đễ được hỗ trợ!"}</div>
      <div className=" grid grid-cols-2 gap-2 w-full">
        <button
          onClick={() => {
            window.location.replace(`/orders?statuses=NEW`)
          }}
          className=" bg-white border border-neutral_300 text-sm text h-[38px] rounded-lg"
        >
          Quản lý đơn hàng
        </button>
        <button
          onClick={() => {
            onBack()
          }}
          className=" bg-primary  text-sm  text-white h-[38px] rounded-lg"
        >
          Thanh toán lại
        </button>
      </div>
    </div>
  )
}
