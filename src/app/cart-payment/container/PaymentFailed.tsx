import { useRouter } from "next/navigation"
import { ICON_WORLDFIRST_PAYMENT_FAILED } from "public/cart"
import { FC } from "react"
import { PrimaryButton } from "@/component/DesignSystem/Basic/Button/PrimaryButton"

type Props = {}

export const PaymentFailed: FC<Props> = () => {
  const router = useRouter()

  return (
    <>
      <div className="flex flex-col items-center gap-6 max-w-[510px] mx-auto">
        <img src={ICON_WORLDFIRST_PAYMENT_FAILED} alt="" className="w-72 h-auto min-h-[130px]" />

        <span className="text-base text-primary mt-2 font-medium">Thanh Toán Thất Bại</span>

        <span className="text-gray_600 text-center text-sm">
          Chúng tôi xin lỗi thông báo rằng thanh toán của bạn cho đơn hàng của mình đã không thành công. Điều này có thể do một số nguyên nhân khác nhau, và chúng tôi rất tiếc vì sự bất tiện này.
        </span>
      </div>

      <PrimaryButton onClick={() => router.push("/orders")}>Đến quản lý đơn</PrimaryButton>
    </>
  )
}
