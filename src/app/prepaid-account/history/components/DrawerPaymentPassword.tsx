"use client"

import { get } from "lodash"
import React, { useMemo } from "react"
import { css } from "@emotion/css"
import { faXmark } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Drawer } from "@/component/DesignSystem/Basic/Drawer"
import { useRequestOtp } from "@/hook/useAuth"
import { useMessageNotification } from "@/hook/useMessageNotification"
import { localStore } from "@/util/LocalStore"

type Props = {
  isOpen: boolean
  isShowWarning: boolean
  handleIsOpenChangePaymentPwd: () => void
  handleIsShowWarning: () => void
  handleIsOpenPaymentPwd: () => void
  handleOpenForgotPaymentPwd: () => void
}

enum TypePaymentPwd {
  CHANGE = "change",
  FORGOT = "forgot",
}

const options = [
  {
    title: "Đổi mật khẩu thanh toán",
    type: TypePaymentPwd.CHANGE,
  },
  {
    title: "Quên mật khẩu thanh toán",
    type: TypePaymentPwd.FORGOT,
  },
]

export const DrawerPaymentPassword: React.FC<Props> = ({ isOpen, handleIsOpenChangePaymentPwd, handleOpenForgotPaymentPwd, handleIsOpenPaymentPwd, handleIsShowWarning }) => {
  const requestOtpMutation = useRequestOtp()

  const profile = useMemo(() => localStore.getJson("loggedUser"), [])
  const { setMessage } = useMessageNotification()

  return (
    <Drawer
      open={isOpen}
      rootClassName={css`
        .ant-drawer-body {
          padding: 8px 0 8px;
        }
      `}
      className="flex flex-col"
      onClose={handleIsOpenPaymentPwd}
      placement={"bottom"}
      closable={false}
      key={"bottom"}
    >
      <div className="w-full flex mb-4 px-2">
        <div className="font-semibold text-base mx-auto w-fit">Mật khẩu thanh toán</div>
        <FontAwesomeIcon onClick={handleIsOpenPaymentPwd} className="  text-[20px] text-gray_300" icon={faXmark} />
      </div>
      <div className="mt-4">
        <ul className="list-none m-0 p-0">
          {options?.map(({ title, type }, index) => (
            <li
              key={type}
              onClick={() => {
                if (type === TypePaymentPwd.CHANGE) {
                  handleIsOpenPaymentPwd()
                  handleIsOpenChangePaymentPwd()
                } else {
                  handleIsOpenPaymentPwd()
                  requestOtpMutation.mutate(
                    {
                      method: "SMS",
                      phone: profile?.mobile,
                    },
                    {
                      onError: (error) => {
                        if (get(error, "response.data.error") === "auth-005") {
                          handleIsShowWarning()
                        }
                        if (get(error, "response.data.error") === "auth-004") {
                          setMessage("Bạn vừa gửi OTP vui lòng đợi")
                          handleOpenForgotPaymentPwd()
                        }
                      },
                      onSuccess: () => {
                        handleOpenForgotPaymentPwd()
                      },
                    }
                  )
                }
              }}
              className={`text-start text-gray_600 text-sm px-2 py-3  ${options.length - 1 !== index && "border-b border-b-neutral_300"}`}
            >
              {title}
            </li>
          ))}
        </ul>
      </div>
    </Drawer>
  )
}
