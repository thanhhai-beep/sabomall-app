import Image from "next/image"
import React from "react"
import { Button } from "@component/DesignSystem/Basic"
import { faPlus } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

export const InitializeAddressSection = () => {
  return (
    <div className={"flex flex-col justify-center items-center mt-[57px] px-2"}>
      <Image width={100} height={120} src={"/img/address/empty.png"} alt={"empty"} />
      <p className={"text-[#5A5A5A] text-xs text-center"}>Thêm địa chỉ nhận hàng của bạn tại đây</p>
      <Button
        onClick={() => {
          window.location.href = "/address/create?initialize=new"
        }}
        className={`h-10 w-[176px] px-5 py-[10px] text-base leading-[22px] font-normal`}
        block
        type="primary"
        variant="secondary"
        size="large"
        title="Thêm địa chỉ mới"
        icon={<FontAwesomeIcon icon={faPlus} />}
        iconPlacement={"right"}
      />
    </div>
  )
}
