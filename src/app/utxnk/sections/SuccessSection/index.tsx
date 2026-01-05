import { Image } from "antd"
import { useRouter } from "next/navigation"
import { SUCCESS_UTXNK } from "public/cart"
import React from "react"
import { Button } from "@/component/DesignSystem/Basic"
import { Drawer } from "@/component/DesignSystem/Basic/Drawer"

interface Props {
  isSuccess: boolean
  codeOrder: string
}

export const SuccessUtxnk: React.FC<Props> = ({ isSuccess, codeOrder }) => {
  const router = useRouter()
  return (
    <Drawer
      title={<div className={"text-sm text-gray_900 font-semibold"}>Yêu Cầu Báo Giá Thành Công</div>}
      placement={"bottom"}
      open={isSuccess}
      showCloseIcon={true}
      closeIconClassName={"text-gray_600 !top-[2px]"}
      height={"auto"}
      onClose={() => router.push(`/cart`)}
    >
      <div className="flex flex-col items-center gap-y-4">
        <Image preview={false} src={SUCCESS_UTXNK} width={135} height={80} />
        <div className="text-xs text-gray_900">Quý khách sẽ sớm nhận được các đề xuất từ những đơn vị dịch vụ uy tín tham gia trong quá trình báo giá.</div>
        <div className="flex w-full gap-x-2">
          <Button onClick={() => router.push(`/orders/${codeOrder}?status=NEW&eiOrder=true`)} variant="text" size="large" title="Chi tiết báo giá" className="w-full" />
          <Button onClick={() => router.push(`/cart`)} variant="primary" size="large" title="Tiếp tục đặt hàng" className="w-full" />
        </div>
      </div>
    </Drawer>
  )
}
