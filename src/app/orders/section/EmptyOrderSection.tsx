import Image from "next/image"
import { FC } from "react"

type Props = {
  isActiveSearch?: boolean
}

export const EmptyOrderSection: FC<Props> = ({ isActiveSearch }) => {
  return (
    <div className={"flex flex-col justify-center items-center gap-4 mt-10"}>
      <Image src={!isActiveSearch ? "/img/orders/empty-order.png" : "/search.png"} alt={"empty"} width={100} height={100} />
      <p className={"text-sm text-gray_600 m-0"}>{isActiveSearch ? "Không tìm được đơn hàng nào" : "Danh sách đơn trống!"} </p>
    </div>
  )
}
