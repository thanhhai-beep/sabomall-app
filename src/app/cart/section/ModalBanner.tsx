import { styleModal } from "./styleModel"
import { Checkbox, Modal } from "antd"
import Link from "next/link"
import React, { FC, useState } from "react"
import { Button } from "@/component/DesignSystem/Basic"
import { useGetPolicyShowMandate, useUpdatePolicyShowMandate } from "@/hook/usePolicy"

type Props = {
  isModelBanner: boolean
  setIsModelBanner: (value: boolean) => void
}
export const ModalBanner: FC<Props> = ({ isModelBanner, setIsModelBanner }) => {
  const { data } = useGetPolicyShowMandate()
  const dataShowMandate = data?.data
  const { mutate } = useUpdatePolicyShowMandate()
  const [checked, setChecked] = useState(false)

  const handleUpdatePolicyShowMandate = () => {
    if (checked) {
      mutate(false)
    } else {
      setIsModelBanner(false)
    }
  }

  return (
    <Modal
      open={isModelBanner && dataShowMandate?.showMandate}
      title={null}
      footer={null}
      maskClosable={false}
      onCancel={() => {
        handleUpdatePolicyShowMandate()
      }}
      className={styleModal}
      centered
    >
      <div className="flex flex-col gap-4 mt-1">
        <div className="flex flex-col gap-1 capitalize">
          <span className="text-base font-semibold text-white">Ra mắt dịch vụ Ủy thác xuất nhập khẩu</span>
          <span className="text-sm text-white">dành cho các đơn hàng số lượng lớn</span>
        </div>
        <img src="/cart/icon_cuate.svg" alt="" className="w-full" />
        <div className="flex items-center gap-2">
          <Checkbox
            checked={checked}
            onChange={(e) => {
              setChecked(e.target.checked)
            }}
          >
            <span className="text-white text-sm">Không hiển thị lại</span>
          </Checkbox>
        </div>
        <div className="flex gap-2 items-center">
          <Button
            onClick={() => {
              handleUpdatePolicyShowMandate()
              setIsModelBanner(false)
            }}
            type="primary"
            variant="delete"
            size="large"
            title="Đóng"
            className="w-full rounded-full bg-transparent text-white text-sm font-medium"
          />
          <Link href={"https://help.sabomall.com/quy-dinh-chinh-sach/chinh-sach-uy-thac-xuat-nhap-khau"}>
            <Button variant="secondary" className="w-full rounded-full focus:text-white hover:text-white" type="default" size="large" title="Tìm Hiểu ngay" />
          </Link>
        </div>
      </div>
    </Modal>
  )
}
