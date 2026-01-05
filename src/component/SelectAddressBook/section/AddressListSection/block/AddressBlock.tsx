import { Radio } from "antd"
import Link from "next/link"
import React from "react"
import { AddressView, LocationView } from "@type/Address"
import { flattenLocation } from "@util/Common"

interface IProps {
  address: AddressView
  checked?: boolean
  onChange?: (value: number) => void
  showEditButton?: boolean
  typeCart?: string
}

export const AddressBlock: React.FC<IProps> = (props: IProps) => {
  const { address, checked, showEditButton, typeCart } = props
  const flattenedLocations = flattenLocation(address?.location)
  const country = flattenedLocations.find((el: LocationView) => el.type === "COUNTRY")?.code
  const province = flattenedLocations.find((el: LocationView) => el.type === "PROVINCE")?.name
  const locationLevel1 = flattenedLocations[2]?.name
  const locationLevel2 = flattenedLocations[3]?.name
  const locationLevel3 = flattenedLocations?.length === 5 ? flattenedLocations[4]?.name : ""

  const handleSelectAddress = (value: number) => {
    props?.onChange?.(value)
  }

  return (
    <div className={"py-[8px]"}>
      <div className={"flex items-center"} onClick={() => handleSelectAddress(address.id as number)}>
        <Radio value={address.id} checked={checked} className={"flex-none"}></Radio>
        <div className={"grow"}>
          <div className={"flex items-start justify-between mb-[8px]"}>
            <div className={"flex gap-[8px] w-[75%] items-center"}>
              <div className={"text-[#1A1A1A] text-[14px] font-[590] break-words line-clamp-2"}>{address?.fullname}</div>
              <div className={"text-[#7D7E7E] text-[12px] font-[400]"}>{address?.phone}</div>
            </div>

            {showEditButton && (
              <Link
                onClick={(e) => e.stopPropagation()}
                href={`/address/${address.id}?redirectBackUrl=${window.location.href}&typeConfirm=${typeCart}`}
                prefetch={false}
                className={"text-gray_300 text-[10px] font-[400] px-2 no-underline w-[25%] text-end"}
              >
                Chỉnh sửa
              </Link>
            )}
          </div>
          <div className={"text-[#1A1A1A] text-[12px]"}>
            {country === "VN"
              ? `${address?.detail}, ${address?.location?.display}`
              : `${province ? `${province}, ` : ""}${locationLevel1 ? `${locationLevel1}, ` : ""}${locationLevel2 ? `${locationLevel2}, ` : ""}${
                  locationLevel3 ? `${locationLevel3}, ` : ""
                }${address?.detail}`}
          </div>
          {address?.defaultAddress && (
            <div className={"mt-2 w-auto h-full pl-1 pr-1 bg-[#FFEDEF] border-[1px] border-solid border-primary rounded justify-center items-center inline-flex"}>
              <div className={"text-[10px] text-primary m-0 leading-5"}>Địa chỉ mặc định</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
