import { Divider, Radio } from "antd"
import classNames from "classnames"
import { map } from "lodash"
import Link from "next/link"
import React, { FC, useCallback, useEffect, useState } from "react"
import { Button } from "@component/DesignSystem/Basic"
import { faPlus } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { AddressView, LocationView } from "@type/Address"
import { flattenLocation } from "@util/Common"

type Props = {
  value?: number | string
  setLocation: (value: any) => void
  addNewAddressBookUrl?: string
  addressBookList?: AddressView[]
  defaultLocation?: any
  onCancel?: () => void
}

export const SelectAddressBook: FC<Props> = ({ defaultLocation, onCancel, setLocation, addressBookList }) => {
  const flattenedLocations = flattenLocation(defaultLocation?.location)
  const country = flattenedLocations.find((el: LocationView) => el.type === "COUNTRY")?.code
  const province = flattenedLocations.find((el: LocationView) => el.type === "PROVINCE")?.name
  const locationLevel1 = flattenedLocations[2]?.name
  const locationLevel2 = flattenedLocations[3]?.name
  const locationLevel3 = flattenedLocations?.length === 5 ? flattenedLocations[4]?.name : ""
  const [selectedAddress, setSelectedAddress] = useState<AddressView | null>(null)

  useEffect(() => {
    setSelectedAddress(defaultLocation)
  }, [defaultLocation])

  const onSubmit = useCallback(() => {
    setLocation({ locationDefault: selectedAddress, listAddressVN: addressBookList })
    onCancel?.()
  }, [onCancel, selectedAddress, addressBookList, setLocation])

  return (
    <>
      <Link href={`/address/create?redirectBackUrl=${window.location.href}`} prefetch={false} className={"p-0 h-fit mb-2 block text-center m-auto text-primary"}>
        <FontAwesomeIcon icon={faPlus} className={"mr-2"} />
        Thêm địa chỉ mới
      </Link>
      <div className={"h-[400px] overflow-auto"}>
        {map(addressBookList, (address: any) => (
          <div className={"py-[8px]"}>
            <div className={classNames("flex items-start  border p-3 rounded-2xl", selectedAddress?.id === address?.id && "border-primary")} onClick={() => setSelectedAddress(address)}>
              <Radio value={address?.id} checked={selectedAddress?.id === address?.id} className={"flex-none mr-3"}></Radio>
              <div className={"grow "}>
                <div className={"flex items-start justify-between mb-1 "}>
                  <div className={"flex gap-[8px] w-[75%] items-center leading-5"}>
                    <div className={"text-[#1A1A1A] text-[12px] font-[590] break-words line-clamp-2"}>{address?.fullname}</div>
                    <div className={"text-[#7D7E7E] text-[12px] font-[400]"}>{address?.phone}</div>
                  </div>
                </div>
                <div className={"text-[#1A1A1A] text-xs leading-[15px]"}>
                  {country === "VN"
                    ? `${address?.detail}, ${address?.location?.display}`
                    : `${province ? `${province}, ` : ""}${locationLevel1 ? `${locationLevel1}, ` : ""}${locationLevel2 ? `${locationLevel2}, ` : ""}${
                        locationLevel3 ? `${locationLevel3}, ` : ""
                      }${address?.detail}`}
                </div>
                {address?.defaultAddress && (
                  <div className={"mt-1 w-auto h-full pl-1 pr-1 bg-[#FFEDEF] border-[1px] border-solid border-primary rounded justify-center items-center inline-flex"}>
                    <div className={"text-[10px] text-primary m-0 leading-5"}>Địa chỉ mặc định</div>
                  </div>
                )}
              </div>
              <Link onClick={(e) => e.stopPropagation()} href={`/address/${address?.id}?redirectBackUrl=${window.location.href}`} prefetch={false} className={"text-primary text-xs ml-3"}>
                Sửa
              </Link>
            </div>
          </div>
        ))}
      </div>
      <Divider className={"mt-2 mb-8"} />
      <div className={"grid grid-cols-2 gap-2"}>
        <Button onClick={onCancel} className={`h-10 text-base leading-[] font-normal`} variant={"text"} size="large" title="Hủy" />
        <Button onClick={onSubmit} className={`h-10 text-base leading-[] font-normal`} type="primary" size="large" title="Dùng địa chỉ" />
      </div>
    </>
  )
}
