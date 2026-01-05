"use client"

import { checkbox1688Style, drawerStyle, inputPhoneNumberStyle } from "./style"
import { Checkbox, Drawer } from "antd"
import classNames from "classnames"
import { includes } from "lodash"
import Link from "next/link"
import { useState } from "react"
import { Button, InputPhoneNumber } from "@component/DesignSystem/Basic"
import { appConfig } from "@config/app"
import { useVerifyPhoneNumber } from "@hook/useAuth"
import { useUpdatePolicy } from "@hook/usePolicy"
import { PHONE_ERROR_LIST } from "@util/constant"
import { removeCookie } from "@util/Cookie"
import { localStore } from "@util/LocalStore"

interface Props {
  open: boolean
  agreePolicy: boolean
  phoneNumber?: string
  onVerify: (verified: boolean) => void
  onChange: (phoneNumber: string) => void
}

export const VerifyPhoneNumber = (props: Props) => {
  const { agreePolicy } = props
  const [phoneNumber, setPhoneNumber] = useState<string | undefined>(props.phoneNumber)
  const [agreeSabo, setAgreeSabo] = useState(false)
  const [agree1688, setAgree1688] = useState(false)
  const [errorMobile, setErrorMobile] = useState<string | null>(null)
  const updatePolicy = useUpdatePolicy()
  const verifyPhoneNumber = useVerifyPhoneNumber()

  const validateFields = () => {
    const regexPhone = /^((\+?84)?|0?)[1-9]\d{6,8}$/
    let error = null

    if (!phoneNumber) {
      error = "Số điện thoại bắt buộc"
    } else {
      if (includes(PHONE_ERROR_LIST, phoneNumber)) {
        error = "Vui lòng nhập đúng số điện thoại"
      } else if (!regexPhone.test(phoneNumber)) {
        error = "Số điện thoại không hợp lệ"
      } else {
        if (phoneNumber?.length < 9 || phoneNumber?.length > 10) {
          error = "Số điện thoại từ 9-10 ký tự"
        } else {
          error = null
        }
      }
    }
    setErrorMobile(error)

    return error === null
  }

  const handleChangePhoneNumber = (value: string) => {
    setErrorMobile(null)
    setPhoneNumber(value)
    props.onChange(value)
  }

  const handleVerifyPhone = () => {
    if (!validateFields()) {
      return
    }

    updatePolicy.mutateAsync().then(() => {
      localStore.setItem("isPolicy", true)
      props.onVerify(true)

      // verifyPhoneNumber.mutateAsync(phoneNumber as string).then((response) => {
      //   if (response?.data?.verified) {
      //     setErrorMobile("Số điện thoại này đã có người sử dụng")
      //   } else {
      //     props.onVerify(true)
      //   }
      // })
    })
  }

  const handleChangeAccount = () => {
    removeCookie("accessToken")
    removeCookie("m1AccessToken")
    removeCookie("loggedUser")
    localStore.removeItem("loggedUser")
    localStore.removeItem("accessToken")
    localStore.removeItem("m1AccessToken")
    localStore.removeItem("isPolicy")
    window.location.href = appConfig.logoutRootUrl
  }

  return (
    <Drawer rootClassName={drawerStyle} placement={"bottom"} closeIcon={false} title={null} open={props.open} height={"auto"}>
      <div className={"flex flex-col gap-[16px]"}>
        <div className={"text-[16px] text-gray_900 font-semibold"}>Cập nhật số điện thoại</div>
        <div className={"flex flex-col gap-[8px]"}>
          <div className={"h-[58px]"}>
            <InputPhoneNumber
              parentClassName={classNames(inputPhoneNumberStyle, phoneNumber && "touched")}
              className={"mb-[16px]"}
              inputClassName={"input-phone-number"}
              selectClassName={classNames("select-country", "select-country-override")}
              value={phoneNumber}
              onChange={(e) => handleChangePhoneNumber(e.target.value)}
            />
            <div className={classNames("text-red_800 text-[12px] font-normal", errorMobile && "mt-2")}>{errorMobile}</div>
          </div>
          <div className={"text-[12px] text-gay_300 mt-[8px]"}>Lưu ý: Hệ thống không hỗ trợ nhà mạng Vietnamobile</div>

          {!agreePolicy && (
            <>
              <Checkbox checked={agreeSabo} onChange={(e) => setAgreeSabo(e.target.checked)} className={"text-gray_700 text-[12px] flex items-start"}>
                Tôi đồng ý với{" "}
                <Link href={"https://sabomall.com/policy"} target={"_blank"} className={"text-primary no-underline"}>
                  Điều khoản dịch vụ
                </Link>{" "}
                của SaboMall
              </Checkbox>
              <Checkbox checked={agree1688} onChange={(e) => setAgree1688(e.target.checked)} className={"text-gray_700 text-[12px] flex items-start " + checkbox1688Style}>
                Tôi đồng ý với{" "}
                <Link
                  target={"_blank"}
                  href={"https://terms.alicdn.com/legal-agreement/terms/common_platform_service/20230920180838377/20230920180838377.html"}
                  className={"text-primary no-underline"}
                >
                  Điều khoản dịch vụ
                </Link>
                {", "}
                <Link target={"_blank"} href={"https://terms.alicdn.com/legal-agreement/terms/privacy_policy_full/20230919144510933/20230919144510933.html"} className={"text-primary no-underline"}>
                  Chính sách bảo mật
                </Link>{" "}
                và{" "}
                <Link target={"_blank"} href={"https://terms.alicdn.com/legal-agreement/terms/b_end_product_protocol/20231031170142902/20231031170142902.html"} className={"text-primary no-underline"}>
                  Thỏa thuận liên kết tài khoản giữa SaboMall và 1688
                </Link>{" "}
              </Checkbox>
            </>
          )}
        </div>
        <div className={"flex items-center justify-end gap-[8px]"}>
          <Button variant={"secondary"} className={"text-[16px] h-[40px] flex-1"} title={"Thử với tài khoản khác"} onClick={() => handleChangeAccount()} />
          <Button
            loading={updatePolicy.isPending || verifyPhoneNumber.isPending}
            disabled={agreePolicy ? false : !agreeSabo || !agree1688}
            onClick={handleVerifyPhone}
            className={"text-[16px] h-[40px] flex-1"}
            title={"Cập nhật"}
          />
        </div>
      </div>
    </Drawer>
  )
}
