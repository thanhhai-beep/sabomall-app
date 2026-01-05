import { useRouter } from "next/navigation"
import { FC } from "react"
import { Button } from "@/component/DesignSystem/Basic"
import { TTicket } from "@/type/Ticket"

type Props = {
  ticketResponse: TTicket
}

const SuccessCreateTicket: FC<Props> = ({ ticketResponse }) => {
  const router = useRouter()
  return (
    <div className="w-screen min-h-screen px-4 bg-white flex flex-col justify-center items-center py-[60px]">
      <div className="text-center">
        <img src="/ticket_success.png" className="object-cover" alt="" />
        <span className="block mt-10 mb-6 text-green_900 text-2xl font-medium capitalize">Tạo khiếu nại thành công</span>
        <span className="text-gray_600">Chúng tôi đã nhận được thông tin của bạn và sẽ tiếp tục xử lý một cách nhanh chóng.</span>
        <div className="flex justify-center gap-4 flex-wrap mt-10">
          <Button
            onClick={() => {
              router.push("/orders?statuses=NEW")
            }}
            size="large"
            variant="secondary"
            type="link"
            className="h-10 text-base leading-5 font-normal !shadow-non mr-1"
            title="Quản lý đơn hàng"
          />
          <Button
            onClick={() => {
              router.push(`/tickets/${ticketResponse?.code}`)
            }}
            size="large"
            className="h-10 text-base leading-5 font-normal !shadow-non ml-1"
            title="Chi tiết khiếu nại"
          />
        </div>
      </div>
    </div>
  )
}

export default SuccessCreateTicket
