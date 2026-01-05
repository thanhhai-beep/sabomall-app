import { Modal } from "antd"
import React, { FC } from "react"
import { Button } from "@/component/DesignSystem/Basic"

type Props = {
  isOpen: boolean
  onCancel: (value: boolean) => void
  onSubmit: (skuIds: string[], isAll?: boolean) => void
  skuIds?: string[]
}
export const ModalDelete: FC<Props> = ({ isOpen, onCancel, onSubmit, skuIds }) => {
  return (
    <Modal
      open={isOpen}
      title={null}
      footer={null}
      maskClosable={true}
      onCancel={() => {
        onCancel(false)
      }}
      centered
      style={{ padding: "0px !important" }}
      width={400}
    >
      <div className="flex flex-col ">
        <div className="text-center text-[16px] font-semibold">Xoá sản phẩm </div>
        <div className="text-center text-gray_900 text-sm mt-2">Bạn có chắc chắn muốn xoá sản phẩm này khỏi giỏ hàng không?</div>
        <div className="flex flex-row justify-center gap-4 mt-4">
          <div
            className="text-sm leading-[22px] font-[457] rounded-xl px-4 py-2 flex-1 text-center text-primary h-[40px]"
            onClick={() => {
              onCancel(false)
            }}
          >
            Hủy
          </div>
          <Button
            className="text-sm leading-[22px] font-[457] px-4 py-2 bg-primary text-white flex-1"
            onClick={() => {
              onSubmit(skuIds || [])
            }}
            size="large"
            title="Xóa"
          >
            Xóa
          </Button>
        </div>
      </div>
    </Modal>
  )
}
