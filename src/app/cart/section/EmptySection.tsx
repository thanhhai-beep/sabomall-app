import Image from "next/image"
import Link from "next/link"
import React from "react"
import { faArrowRight } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

export const EmptySection = () => {
  return (
    <div className="mt-12 h-[70vh] items-center content-center">
      <div className="flex flex-row justify-center mt-4">
        <Image width={130} height={120} src={"/img/cart_empty.png"} className="object-contain" alt={""} />
      </div>
      <div className="flex flex-row justify-center mt-4">
        <div className="text-xs text-gray_700 font-normal">Không có sản phẩm nào trong giỏ hàng</div>
      </div>
      <div className="flex flex-row justify-center mt-4">
        <Link href={"/"} className="no-underline flex flex-row justify-center items-center px-[20px] py-[10px] rounded-lg bg-gradient-to-r from-[#FF4000] to-[#FF7500] ">
          <div className="text-white text-xs font-normal ">Tiếp tục mua sắm</div>
          <FontAwesomeIcon icon={faArrowRight} className="text-white ml-2 w-[16px] h-[16px]" />
        </Link>
      </div>
    </div>
  )
}
