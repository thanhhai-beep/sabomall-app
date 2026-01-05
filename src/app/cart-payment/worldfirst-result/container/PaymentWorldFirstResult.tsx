"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { ICON_WORLDFIRST_PAYMENT_PENDING } from "public/cart"

type Props = {}

export const PaymentWorldFirstResult: React.FC<Props> = () => {
  const router = useRouter()

  return (
    <div className="flex items-center justify-center max-w-[510px] mx-auto px-3 text-sm h-screen">
      <div className="flex flex-col items-center justify-center gap-8 pt-1 pb-5">
        <div className="flex flex-col items-center justify-center">
          <img src={ICON_WORLDFIRST_PAYMENT_PENDING} alt="" className="w-52" />
        </div>
        <div className="flex flex-col items-center justify-center">
          <span className="font-medium text-lg text-gray_600 capitalize mb-6">Đang xử lý...</span>
          <p className="text-gray_600 text-center">
            Giao dịch đang được xử lý, chúng tôi sẽ thông báo cho bạn kết quả vào email sau khi có kết quả từ đối tác World First.
            <br />
            Vui lòng không thực hiện lại giao dịch cho đến khi có thông báo mới để tránh trùng lặp.
          </p>
        </div>
        <div className=" flex flex-row gap-2">
          <Link href="/orders" className={"bg-orange_300 no-underline text-sm text-primary text-center h-[40px] leading-[40px] rounded-[8px] px-4"}>
            Đến quản lý đơn
          </Link>

          <Link href="/" className={"no-underline bg-primary text-sm text-white text-center h-[40px] leading-[40px] rounded-[8px] px-4"} onClick={() => router.push("/cart")}>
            Tiếp tục đặt hàng
          </Link>
        </div>
      </div>
    </div>
  )
}
