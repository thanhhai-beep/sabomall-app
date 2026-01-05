import Link from "next/link"
import React from "react"
import { AddressView, LocationView } from "@type/Address"
import { flattenLocation } from "@util/Common"

interface IProps {
  address: AddressView
}

export const AddressBlock: React.FC<IProps> = ({ address }) => {
  const flattenedLocations = flattenLocation(address?.location)
  const country = flattenedLocations.find((el: LocationView) => el.type === "COUNTRY")?.code
  const province = flattenedLocations.find((el: LocationView) => el.type === "PROVINCE")?.name
  const locationLevel1 = flattenedLocations[2]?.name
  const locationLevel2 = flattenedLocations[3]?.name
  const locationLevel3 = flattenedLocations?.length === 5 ? flattenedLocations[4]?.name : ""

  return (
    <div>
      <div className={"flex justify-between items-start leading-5"}>
        <div className={"flex items-start w-[85%]"}>
          <p className={"m-0 text-[#1A1A1A] text-sm leading-5 font-[590] mt-0 break-words line-clamp-2"}>{address?.fullname}</p>
          <p className={"m-0 text-[#7D7E7E] text-xs leading-5 font-[400] mt-0 ml-2"}>{address?.phone}</p>
        </div>
        <Link onClick={() => (window.location.href = `/address/${address?.id}`)} href={""} className={"text-[#339DFF] text-xs leading-5 font-[400] no-underline w-[25%] text-end"}>
          Chỉnh sửa
        </Link>
      </div>

      <p className={"text-[#1A1A1A] text-xs leading-[15px] my-0 mt-1"}>
        {country === "VN"
          ? `${address?.detail}, ${address?.location?.display}`
          : `${province ? `${province}, ` : ""}${locationLevel1 ? `${locationLevel1}, ` : ""}${locationLevel2 ? `${locationLevel2}, ` : ""}${
              locationLevel3 ? `${locationLevel3}, ` : ""
            }${address?.detail}`}
      </p>

      {address?.defaultAddress && (
        <div className={"mt-2 w-auto h-full pl-1 pr-1 bg-[#FFEDEF] border-[1px] border-solid border-primary rounded justify-center items-center inline-flex"}>
          <p className={"text-[10px] text-primary m-0 leading-5"}>Địa chỉ mặc định</p>
        </div>
      )}
    </div>
  )
}
