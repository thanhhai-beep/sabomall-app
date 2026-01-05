"use client"

import { AddressBlock } from "./block/AddressBlock"
import { useRouter } from "next/navigation"
import { Button } from "@component/DesignSystem/Basic"
import { AddressView } from "@type/Address"

interface IProps {
  addresses: AddressView[]
  value?: number | string
  onChange?: (value: number) => void
  addNewAddressBookUrl?: string
  showAddButton?: boolean
  showEditButton?: boolean
  typeCart?: string
}

export const AddressListSection: React.FC<IProps> = (props: IProps) => {
  const { addresses, value, onChange, showAddButton, showEditButton, typeCart } = props
  const router = useRouter()
  let addNewAddressBook = `/address/create?redirectBackUrl=${window.location.href}&typeConfirm=${typeCart}`

  if (props.addNewAddressBookUrl) {
    addNewAddressBook = props.addNewAddressBookUrl
  }

  return (
    <div style={{ height: window.innerHeight / 2, overflowY: "auto" }}>
      <div className="divide-y divide-[#f6f6f6]">
        {addresses?.map((address: any, index: number) => (
          <AddressBlock key={index} showEditButton={showEditButton} address={address} checked={Number(value) === Number(address.id)} onChange={onChange} typeCart={typeCart} />
        ))}
      </div>

      {showAddButton && (
        <div className={"bg-white p-4 border-t-[1px] border-[#EBEBEB] border-solid fixed bottom-0 w-[calc(100vw_-_32px)]"}>
          <Button onClick={() => router.push(addNewAddressBook)} className={`h-10 text-base leading-[] font-normal`} block type="primary" size="large" title="Thêm địa chỉ mới" />
        </div>
      )}
    </div>
  )
}
