import { Modal } from "antd"
import React, { FC } from "react"
import { Button } from "@/component/DesignSystem/Basic"

type Props = {
  isOpen: boolean
  onClose: () => void
  onBack: () => void
}
export const ModalBack: FC<Props> = ({ isOpen, onClose, onBack }) => {
  return (
    <Modal
      open={isOpen}
      title={null}
      footer={null}
      maskClosable={true}
      onCancel={() => {
        onClose()
      }}
      centered
      style={{ padding: "0px !important" }}
      width={400}
    >
      <div className="flex flex-col ">
        <div className="text-center text-[16px] font-semibold">Thông báo</div>
        <div className="text-center text-gray_900 text-sm mt-2">Đang trong tiến trình thanh toán, nếu bạn rời đi thì sẽ chưa thể hoàn thành thanh toán cho đơn hàng</div>
        <div className="flex flex-row justify-center gap-4 mt-4">
          <div
            className="text-sm leading-[22px] font-[457] rounded-xl px-4 py-2 flex-1 text-center text-primary h-[40px]"
            onClick={() => {
              onBack()
            }}
          >
            Rời khỏi
          </div>
          <Button
            className="text-sm leading-[22px] font-[457] px-4 py-2 bg-primary text-white flex-1"
            onClick={() => {
              onClose()
            }}
            size="large"
            title="Tiếp tục thanh toán"
          />
        </div>
      </div>
    </Modal>
  )
}
