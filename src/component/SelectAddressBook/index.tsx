"use client"

import { AddressListSection } from "./section/AddressListSection"
import { isEmpty } from "lodash"
import { useMemo } from "react"
import { useGetListAddress } from "@hook/useAddress"
import { AddressView } from "@type/Address"
import { findLocationWithLevel } from "@/util/Common"

interface Props {
  value?: number | string
  onChange?: (value: number) => void
  addNewAddressBookUrl?: string
  addressBookList?: AddressView[]
  showAddButton?: boolean
  showEditButton?: boolean
  typeCart?: string
}

export const SelectAddressBook = (props: Props) => {
  const { data: addressesResponse } = useGetListAddress()

  const addressBookList = useMemo(() => {
    if (props?.typeCart === "utxnk") {
      return props?.addressBookList || addressesResponse?.data?.filter((iFil) => findLocationWithLevel(iFil.location, "parent", "COUNTRY") === "VN")
    } else {
      return !isEmpty(props.addressBookList) ? props.addressBookList : addressesResponse?.data
    }
  }, [addressesResponse, props.addressBookList, props.typeCart])

  return (
    <AddressListSection
      showEditButton={props.showEditButton}
      showAddButton={props.showAddButton}
      addNewAddressBookUrl={props.addNewAddressBookUrl}
      addresses={addressBookList || []}
      value={props.value}
      onChange={props.onChange}
      typeCart={props.typeCart}
    />
  )
}
