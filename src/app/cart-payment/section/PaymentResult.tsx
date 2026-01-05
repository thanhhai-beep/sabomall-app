import classNames from "classnames"
import { PAYMENT_FAILED, PAYMENT_SUCCESS } from "public/payment"

export const PaymentResult = ({ result, onBack }: { result: boolean; onBack: () => void }) => {
  return (
    <div className=" bg-white  items-center flex flex-col h-screen p-4">
      <img alt={""} src={result ? PAYMENT_SUCCESS : PAYMENT_FAILED} className="w-[222px]  mt-[80px] h-[160px] object-contain" />
      <div className={classNames("capitalize text-2xl font-bold mt-8 mb-4 ", result ? "text-green_900" : "text-red_800")}>{result ? "Thanh toán Thành công" : "Thanh toán thất bại"}</div>
      <div className="text-sm text-gray_900 text-center  mb-14">
        {result
          ? "Thanh toán đơn hàng Thành công. Bạn sẽ nhận được thông báo khi đơn hàng được gửi đi kèm thông tin vận chuyển."
          : "Chưa thanh toán Thành công cho đơn hàng, quý khách vui lòng kiểm tra lại quá trình thanh toán. Chúng tôi xin lỗi vì sự bất tiện này!"}
      </div>
      {result ? (
        <div className=" grid grid-cols-2 gap-2 w-full">
          <button
            onClick={() => {
              window.location.replace(`/orders?statuses=DEPOSITED%2CACCEPTED%2CPURCHASING%2CPROCESSING%2CPENDING`)
            }}
            className=" bg-white border border-primary text-sm text-primary h-[38px] rounded-lg"
          >
            Đến quản lý đơn
          </button>
          <button
            onClick={() => {
              window.location.replace(`/cart`)
            }}
            className=" bg-primary  text-sm  text-white h-[38px] rounded-lg"
          >
            Tiếp tục đặt hàng
          </button>
        </div>
      ) : (
        <div className=" grid grid-cols-2 gap-2 w-full">
          <button
            onClick={() => {
              window.location.replace(`/orders?statuses=NEW`)
            }}
            className=" bg-white border border-primary text-sm text-primary h-[38px] rounded-lg"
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
      )}
    </div>
  )
}
