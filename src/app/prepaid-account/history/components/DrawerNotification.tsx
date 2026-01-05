"use client"

import React from "react"
import { css } from "@emotion/css"
import { faXmark } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Button } from "@/component/DesignSystem/Basic"
import { Drawer } from "@/component/DesignSystem/Basic/Drawer"

type Props = {
  isOpen: boolean
  handleOpenNotification: () => void
  handleOpenSetupPaymentPwd: () => void
}

export const DrawerNotification: React.FC<Props> = ({ isOpen, handleOpenSetupPaymentPwd, handleOpenNotification }) => {
  return (
    <Drawer
      open={isOpen}
      rootClassName={css`
        .ant-drawer-body {
          padding: 8px 0 8px;
        }
      `}
      onClose={handleOpenNotification}
      className="flex flex-col"
      placement={"bottom"}
      closable={false}
      key={"bottom"}
    >
      <div className="">
        <div className="w-full flex mb-4 px-2">
          <div className="font-semibold text-base mx-auto w-fit">Thiết Lập Mật Khẩu Thanh Toán</div>
          <FontAwesomeIcon onClick={handleOpenNotification} className="  text-[20px] text-gray_300" icon={faXmark} />
        </div>
        <div className="text-xs text-gray_900 m-4">
          Bạn cần thiết lập mật khẩu thanh toán để sử dụng <span className="font-medium">Tài khoản trả trước.</span> Mật khẩu này sẽ được sử dụng để xác nhận thanh toán các giao dịch của bạn trên
          SaboMall
        </div>
        <div className="mt-4 flex gap-4 m-4">
          <Button onClick={handleOpenNotification} className={`h-10 text-base leading-5 font-normal !shadow-none`} block variant="tertiary" size="large" title="Hủy bỏ" />
          <Button
            className={`h-10 text-base leading-5 font-normal !shadow-none`}
            block
            type="primary"
            size="large"
            title="Thiết lập"
            onClick={() => {
              handleOpenNotification()
              handleOpenSetupPaymentPwd()
            }}
          />
        </div>
      </div>
    </Drawer>
  )
}
