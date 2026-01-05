import { useParams, useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { FormUpdateAddressSection } from "@app/address/[id]/section/FormUpdateAddressSection"
import { TitlePage } from "@component/TitlePage"
import { faAngleLeft } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useGetDetailAddress, useGetListAddress } from "@hook/useAddress"
import { AddressView, LocationView } from "@type/Address"
import { findLocationWithLevel, flattenLocation } from "@util/Common"

export const ContainerDetailAddress = () => {
  const { id } = useParams()
  const { data: detailAddressResponse, isLoading } = useGetDetailAddress(id || "", Boolean(id))
  const { data: addressList } = useGetListAddress()
  const detailAddress = detailAddressResponse?.data
  const [addList, setAddList] = useState<AddressView[]>([])
  const [country, setCountry] = useState<string | undefined>()

  useEffect(() => {
    const newAddressList = addressList?.data?.filter((x) => findLocationWithLevel(x.location, "parent", "COUNTRY") === country) || []
    setAddList(newAddressList)
  }, [detailAddress, addressList, country])

  useEffect(() => {
    const flattenedLocations = flattenLocation(detailAddress?.location)
    const country = flattenedLocations.find((el: LocationView) => el.type === "COUNTRY")?.code || ""
    setCountry(country)
  }, [detailAddress, country])

  const searchParams = useSearchParams()
  const router = useRouter()

  return (
    <div className="flex flex-col h-full w-screen bg-white min-h-screen">
      <TitlePage
        title={`Chỉnh sửa địa chỉ ${country === "VN" ? "Việt Nam" : country === "CN" ? "Trung Quốc" : "mới"}`}
        leftIcon={searchParams.get("typeConfirm") !== "utxnk" && <FontAwesomeIcon icon={faAngleLeft} className={"text-[19px] text-[#1A1A1A] font-light"} onClick={() => router.back()} />}
      />
      <FormUpdateAddressSection addressList={addList} detailAddress={detailAddress} isLoading={isLoading} />
    </div>
  )
}
