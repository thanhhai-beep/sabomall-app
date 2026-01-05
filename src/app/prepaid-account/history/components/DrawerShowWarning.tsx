"use client"

import React from "react"
import { css } from "@emotion/css"
import { faXmark } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Button } from "@/component/DesignSystem/Basic"
import { Drawer } from "@/component/DesignSystem/Basic/Drawer"

type Props = {
  isOpen: boolean
  handleIsShowWarning: () => void
}

export const DrawerShowWarning: React.FC<Props> = ({ isOpen, handleIsShowWarning }) => {
  return (
    <Drawer
      open={isOpen}
      rootClassName={css`
        .ant-drawer-body {
          padding: 8px 0 8px;
        }
      `}
      onClose={handleIsShowWarning}
      className="flex flex-col"
      placement={"bottom"}
      closable={false}
      key={"bottom"}
    >
      <div>
        <div className="w-full flex mb-4 px-2">
          <div className="font-semibold text-base mx-auto w-fit">Vượt quá số lần gửi OTP</div>
          <FontAwesomeIcon onClick={handleIsShowWarning} className="text-[20px] text-gray_300" icon={faXmark} />
        </div>
        <div className="mt-4 flex flex-col gap-2 m-4">
          <div className="h-3 text-start">Chỉ được nhận 5 OTP/ngày, vui lòng quay lại vào ngày mai.</div>

          <div className="mt-4">
            <Button onClick={handleIsShowWarning} className={`h-10 text-base leading-5 font-normal !shadow-none`} block type="primary" size="large" title="Xác nhận" />
          </div>
        </div>
      </div>
    </Drawer>
  )
}
