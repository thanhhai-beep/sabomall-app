import Image from "next/image"
import Link from "next/link"
import React, { FC } from "react"

type Props = {
  addNewAddressBookUrl?: string
}

export const EmptyAddressSection: FC<Props> = ({ addNewAddressBookUrl = "" }) => {
  addNewAddressBookUrl = `/address/create?initialize=true`
  return (
    <div>
      <div className="flex flex-row justify-center">
        <div className=" text-gray_900 text-base font-semibold">Thêm địa chỉ của bạn</div>
      </div>
      <div className="flex flex-row justify-center mt-4">
        <Image width={130} height={120} src={"/img/address/empty.png"} className="object-contain" alt={""} />
      </div>
      <div className="flex flex-row justify-center mt-4 px-4">
        <div className="text-xs text-gray_700 font-normal text-center">Xin chào! Để đảm bảo trải nghiệm mua sắm tuyệt vời, vui lòng thêm địa chỉ của bạn.</div>
      </div>
      <div className="flex flex-row justify-center mt-4">
        <Link href={addNewAddressBookUrl} prefetch={false} className="no-underline flex flex-row justify-center items-center w-full py-[10px] rounded-lg bg-primary  ">
          <div className="text-white text-xs font-normal ">Thêm địa chỉ ngay</div>
        </Link>
      </div>
    </div>
  )
}
