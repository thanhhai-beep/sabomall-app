"use client"

import { checkbox1688Style, drawerStyle } from "./style"
import { Checkbox, Drawer } from "antd"
import Link from "next/link"
import { useState } from "react"
import { Button } from "@component/DesignSystem/Basic"
import { Message } from "@component/DesignSystem/Basic/Message"
import { useUpdatePolicy } from "@hook/usePolicy"
import { localStore } from "@util/LocalStore"

export const AgreePolicy = () => {
  const [isShowDrawer, setIsShowDrawer] = useState(true)
  const [agreeSabo, setAgreeSabo] = useState(false)
  const [agree1688, setAgree1688] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState("")
  const updatePolicy = useUpdatePolicy()

  const handleAgreePolicy = () => {
    setIsLoading(true)
    updatePolicy.mutateAsync().then(() => {
      setIsLoading(false)
      setMessage("Cập nhật thành công")

      localStore.setItem("isPolicy", true)
      setIsShowDrawer(false)
    })
  }

  return (
    <>
      <Drawer rootClassName={drawerStyle} placement={"bottom"} closeIcon={false} title={null} open={isShowDrawer} height={"auto"} destroyOnClose={true}>
        <div className={"flex flex-col gap-[16px]"}>
          <div className={"text-[16px] text-gray_900 font-bold"}>Cập nhật điều khoản dịch vụ</div>
          <div className={"text-[12px] text-gray_900"}>Chúng tôi đã cập nhật điều khoản dịch vụ, vui lòng kiểm tra và xác nhận để tiếp tục sử dụng dịch vụ.</div>
          <div className={"flex flex-col gap-[8px]"}>
            <Checkbox checked={agreeSabo} onChange={(e) => setAgreeSabo(e.target.checked)} className={"text-gray_700 text-[12px] flex items-start"}>
              Tôi đồng ý với{" "}
              <Link href={"https://sabomall.com/policy"} target={"_blank"} className={"text-primary no-underline"}>
                Điều khoản dịch vụ
              </Link>{" "}
              của SaboMall
            </Checkbox>
            <Checkbox checked={agree1688} onChange={(e) => setAgree1688(e.target.checked)} className={"text-gray_700 text-[12px] flex items-start " + checkbox1688Style}>
              Tôi đồng ý với{" "}
              <Link target={"_blank"} href={"https://terms.alicdn.com/legal-agreement/terms/privacy_policy_full/20230919144510933/20230919144510933.html"} className={"text-primary no-underline"}>
                Chính sách bảo mật
              </Link>{" "}
              và{" "}
              <Link target={"_blank"} href={"https://terms.alicdn.com/legal-agreement/terms/common_platform_service/20230920180838377/20230920180838377.html"} className={"text-primary no-underline"}>
                Điều khoản dịch vụ
              </Link>{" "}
              của 1688.com
            </Checkbox>
          </div>
          <Button loading={isLoading} disabled={!agreeSabo || !agree1688} onClick={handleAgreePolicy} className={"text-[16px] w-full h-[40px]"} title={"Xác nhận"} />
        </div>
      </Drawer>
      {message && <Message content={message} />}
    </>
  )
}
